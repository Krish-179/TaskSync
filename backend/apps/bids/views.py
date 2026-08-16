from django.utils import timezone
from django.db import transaction
from django.db.models import Count, Q
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView, PermissionDenied
from rest_framework.exceptions import ValidationError

from apps.users.permissions import IsClient, IsOwner, IsFreelancer
from apps.users.models import FreelancerProfile, CreditWallet
from apps.contracts.models import Contract
from apps.chat.models import Conversation
from apps.payments.models import EscrowPayment
from apps.jobs.models import Job
from apps.email import send_bid_accepted_email, send_new_bid_email
from .pagination import FreelancerBidPagination
from .serializers import (
    PlaceBidSerializer,
    FreelancerBidDetailSerializer,
    FreelancerBidListSerializer,
    WithdrawBidSerializer,
)
from .models import Bid

# from . import models, serializers

# TODO Phase 3: implement views for Bids


class RejectBidView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def post(self, request, bid_id):
        bid = get_object_or_404(
            Bid.objects.select_related("job"),
            id=bid_id,
            job__client=request.user,
        )

        if bid.status != Bid.Status.PENDING:
            return Response(
                {"detail": "Only pending bids can be rejected."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        bid.status = Bid.Status.REJECTED
        bid.save(update_fields=["status"])

        return Response(
            {"message": "Bid rejected successfully."},
            status=status.HTTP_200_OK,
        )


class PlaceBidView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer]

    def post(self, request, job_id):
        serializer = PlaceBidSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        freelancer = FreelancerProfile.objects.get(user=request.user)

        job = Job.objects.filter(id=job_id, status="open").first()

        if not job:
            raise ValidationError({"detail": "Job not found."})

        if job.client == request.user:
            raise ValidationError({"detail": "You cannot bid on your own job."})

        # Prevent duplicate active bids
        if Bid.objects.filter(
            freelancer=freelancer.user,
            job=job,
            status__in=["pending", "accepted"],
        ).exists():
            raise ValidationError(
                {"detail": "You have already placed a bid on this job."}
            )

        wallet = CreditWallet.objects.get(freelancer=request.user)

        if wallet.balance < 1:
            raise ValidationError({"detail": "Insufficient bid credits."})

        with transaction.atomic():

            # Check for previously rejected/withdrawn bid
            bid = Bid.objects.filter(
                freelancer=freelancer.user,
                job=job,
                status__in=["withdrawn", "rejected"],
            ).first()

            if bid:
                bid.price = serializer.validated_data["price"]
                bid.delivery_date = serializer.validated_data["delivery_date"]
                bid.pitch = serializer.validated_data["proposal"]
                bid.status = "pending"
                bid.save(
                    update_fields=[
                        "price",
                        "updated_at",
                        "delivery_date",
                        "pitch",
                        "status",
                    ]
                )
            else:
                bid = Bid.objects.create(
                    freelancer=freelancer.user,
                    job=job,
                    price=serializer.validated_data["price"],
                    delivery_date=serializer.validated_data["delivery_date"],
                    pitch=serializer.validated_data["proposal"],
                    status="pending",
                )

            wallet.balance -= 1
            wallet.save(update_fields=["balance"])

        send_new_bid_email(job, bid)

        return Response(
            {
                "message": "Bid placed successfully.",
                "remaining_credits": wallet.balance,
            },
            status=status.HTTP_201_CREATED,
        )

    def patch(self, request, job_id):
        serializer = PlaceBidSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        freelancer = FreelancerProfile.objects.get(user=request.user)

        bid = Bid.objects.filter(
            freelancer=freelancer.user,
            job_id=job_id,
            status="pending",
        ).first()

        if not bid:
            raise ValidationError({"detail": "Pending bid not found."})

        bid.price = serializer.validated_data["price"]
        bid.delivery_date = serializer.validated_data["delivery_date"]
        bid.pitch = serializer.validated_data["proposal"]
        bid.save()

        return Response(
            {"message": "Bid updated successfully."},
            status=status.HTTP_200_OK,
        )


class FreelancerBidListView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        freelancer = FreelancerProfile.objects.get(user=request.user)

        queryset = Bid.objects.filter(freelancer=freelancer.user).select_related(
            "job", "job__client", "contract"
        )

        search = request.query_params.get("search")
        status = request.query_params.get("status")
        sort = request.query_params.get("sort", "newest")

        if search:
            queryset = queryset.filter(
                Q(job__title__icontains=search)
                | Q(job__client__first_name__icontains=search)
                | Q(job__client__last_name__icontains=search)
            )

        stats = queryset.aggregate(
            pending=Count("id", filter=Q(status="pending")),
            accepted=Count("id", filter=Q(status="accepted")),
            rejected=Count("id", filter=Q(status="rejected")),
            withdrawn=Count("id", filter=Q(status="withdrawn")),
        )

        # Status
        if status:
            queryset = queryset.filter(status=status)

        # Sorting
        if sort == "oldest":
            queryset = queryset.order_by("created_at")

        elif sort == "price_high":
            queryset = queryset.order_by("-price")

        elif sort == "price_low":
            queryset = queryset.order_by("price")

        else:
            queryset = queryset.order_by("-updated_at")

        paginator = FreelancerBidPagination()
        page = paginator.paginate_queryset(queryset, request)

        serializer = FreelancerBidListSerializer(page, many=True)

        response = paginator.get_paginated_response(serializer.data)
        response.data["stats"] = stats

        return response


class WithdrawBidView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def post(self, request):
        serializer = WithdrawBidSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        freelancer = FreelancerProfile.objects.get(user=request.user)

        bid = get_object_or_404(
            Bid,
            id=serializer.validated_data["bid_id"],
            freelancer=freelancer.user,
        )

        if bid.status != "pending":
            return ValidationError(
                {"detail": "Only pending bids can be withdrawn."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        bid.status = "withdrawn"
        bid.save(update_fields=["status"])

        return Response(
            {"message": "Bid withdrawn successfully."},
            status=status.HTTP_200_OK,
        )


class FreelancerBidDetailView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request, job_id):
        bid = get_object_or_404(
            Bid, freelancer=request.user, job_id=job_id, status="pending"
        )

        serializer = FreelancerBidDetailSerializer(bid)

        return Response(serializer.data)


class AcceptBidView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def post(self, request, bid_id):
        with transaction.atomic():
            try:
                bid = (
                    Bid.objects.select_related("job").select_for_update().get(id=bid_id)
                )
            except Bid.DoesNotExist:
                raise ValidationError("Bid not found.")

            job = Job.objects.select_for_update().get(id=bid.job_id)

            if job.client_id != request.user.id:
                raise PermissionDenied("You can only accept bids on your own jobs.")

            if job.status != Job.Status.OPEN:
                raise ValidationError("This job is no longer open for bidding.")

            if bid.status != Bid.Status.PENDING:
                raise ValidationError("This bid is no longer pending.")

            Bid.objects.filter(job=job, status=Bid.Status.PENDING).exclude(
                id=bid.id
            ).update(status=Bid.Status.REJECTED)

            bid.status = Bid.Status.ACCEPTED
            bid.save(update_fields=["status", "updated_at"])

            job.status = Job.Status.IN_PROGRESS
            job.accepted_bid = bid
            job.save(update_fields=["status", "accepted_bid", "updated_at"])

            contract = Contract.objects.create(
                job=job,
                bid=bid,
                client=job.client,
                freelancer=bid.freelancer,
                agreed_price=bid.price,
                status=Contract.Status.ACTIVE,
            )

            EscrowPayment.objects.create(
                contract=contract,
                amount=bid.price,
                status=EscrowPayment.Status.HELD,
                held_at=timezone.now(),
            )

            Conversation.objects.create(contract=contract)

        send_bid_accepted_email(bid, contract)

        return Response(
            {"contract_id": str(contract.id), "message": "Bid accepted."},
            status=201,
        )
