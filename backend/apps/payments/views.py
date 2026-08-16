from django.db.models import Sum, Q
from django.utils import timezone
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import EscrowPayment
from .serializers import ClientPaymentSerializer, FreelancerPaymentSerializer
from .pagination import FreelancerPaymentPagination, ClientPaymentsPagination
from apps.users.permissions import IsClient, IsOwner, IsFreelancer

# TODO Phase 3: implement views for Payments


class ClientPaymentsView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def get(self, request):
        search = request.query_params.get("search", "").strip()
        status = request.query_params.get("status", "all")
        ordering = request.query_params.get("ordering", "newest")

        payments = EscrowPayment.objects.filter(
            contract__job__client=request.user,
        ).select_related(
            "contract",
            "contract__job",
            "contract__freelancer",
        )

        # Summary (before filters)
        summary = {
            "total": payments.aggregate(total=Sum("amount"))["total"] or 0,
            "held": payments.filter(status=EscrowPayment.Status.HELD).aggregate(
                total=Sum("amount")
            )["total"]
            or 0,
            "released": payments.filter(status=EscrowPayment.Status.RELEASED).aggregate(
                total=Sum("amount")
            )["total"]
            or 0,
            "refunded": payments.filter(status=EscrowPayment.Status.REFUNDED).aggregate(
                total=Sum("amount")
            )["total"]
            or 0,
            "failed": payments.filter(status=EscrowPayment.Status.FAILED).aggregate(
                total=Sum("amount")
            )["total"]
            or 0,
        }

        # Search
        if search:
            payments = payments.filter(
                Q(contract__job__title__icontains=search)
                | Q(contract__freelancer__first_name__icontains=search)
                | Q(contract__freelancer__last_name__icontains=search)
                | Q(contract__freelancer__email__icontains=search)
            )

        # Counts (after filters)
        counts = {
            "all": payments.count(),
            "held": payments.filter(status=EscrowPayment.Status.HELD).count(),
            "released": payments.filter(status=EscrowPayment.Status.RELEASED).count(),
            "refunded": payments.filter(status=EscrowPayment.Status.REFUNDED).count(),
            "failed": payments.filter(status=EscrowPayment.Status.FAILED).count(),
        }

        # Status filter
        if status != "all":
            payments = payments.filter(status=status)

        # Sorting
        ordering_map = {
            "newest": "-created_at",
            "oldest": "created_at",
            "highest_price": "-amount",
            "lowest_price": "amount",
        }

        payments = payments.order_by(ordering_map.get(ordering, "-created_at"))

        paginator = ClientPaymentsPagination()
        page = paginator.paginate_queryset(payments, request)

        serializer = ClientPaymentSerializer(page, many=True)

        return paginator.get_paginated_response(
            {
                "summary": summary,
                "counts": counts,
                "payments": serializer.data,
            }
        )


class FreelancerPaymentsView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer]

    def get(self, request):
        freelancer = request.user

        queryset = (
            EscrowPayment.objects.filter(
                contract__freelancer=freelancer,
            )
            .select_related(
                "contract",
                "contract__job",
                "contract__client",
            )
            .order_by("-created_at")
        )

        search = request.query_params.get("search")
        status = request.query_params.get("status")

        if status == "processing":
            status = "held"

        if search:
            queryset = queryset.filter(
                Q(contract__job__title__icontains=search)
                | Q(contract__client__first_name__icontains=search)
                | Q(contract__client__last_name__icontains=search)
                | Q(stripe_payment_intent_id__icontains=search)
            )

        now = timezone.now()

        stats = {
            "total": queryset.filter(status=EscrowPayment.Status.RELEASED).aggregate(
                total=Sum("amount")
            )["total"]
            or 0,
            "processing": queryset.exclude(
                status=EscrowPayment.Status.RELEASED
            ).aggregate(total=Sum("amount"))["total"]
            or 0,
            "month": queryset.filter(
                status=EscrowPayment.Status.RELEASED,
                created_at__year=now.year,
                created_at__month=now.month,
            ).aggregate(total=Sum("amount"))["total"]
            or 0,
        }

        if status and status != "all":
            queryset = queryset.filter(status=status)

        paginator = FreelancerPaymentPagination()
        page = paginator.paginate_queryset(queryset, request)

        serializer = FreelancerPaymentSerializer(page, many=True)

        return paginator.get_paginated_response(
            {
                "stats": stats,
                "payments": serializer.data,
            }
        )
