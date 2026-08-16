from rest_framework.response import Response
from .models import Category, Job
from django.db.models import Q, OuterRef, Exists, Count
from .pagination import FreelancerJobPagination, ClientJobPagination, JobsPagination
from .serializers import (
    CategorySerializer,
    JobSerializer,
    ClientJobSerializer,
    ClientJobDetailsSerializer,
    FreelancerJobListSerializer,
    FreelancerJobDetailSerializer,
    FeaturedJobSerializer,
    JobListSerializer,
)
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.db.models import Count

from apps.contracts.models import Contract
from apps.users.permissions import IsClient, IsOwner, IsFreelancer
from apps.bids.models import Bid
from apps.bids.serializers import ClientJobBidSerializer

from datetime import date, timedelta

# TODO Phase 3: implement views for Jobs


class CategoryView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        categories = Category.objects.all().order_by("name")
        serializer = CategorySerializer(categories, many=True)
        return Response(serializer.data)


class JobView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def post(self, request):
        serializer = JobSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(client=request.user)

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def patch(self, request, job_id):
        job = get_object_or_404(
            Job,
            id=job_id,
            client=request.user,
        )

        serializer = JobSerializer(
            job,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(serializer.data)


class ClientJobListView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def get(self, request):
        search = request.query_params.get("search", "").strip()
        status = request.query_params.get("status", "all")

        jobs = (
            Job.objects.filter(client=request.user)
            .select_related("category")
            .annotate(bid_count=Count("bids"))
            .order_by("-created_at")
        )

        if search:
            jobs = jobs.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )

        if status != "all":
            jobs = jobs.filter(status=status)

        paginator = ClientJobPagination()
        page = paginator.paginate_queryset(jobs, request)

        serializer = ClientJobSerializer(page, many=True)
        return paginator.get_paginated_response(serializer.data)


class ClientJobDetailsView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def get(self, request, job_id):
        job = get_object_or_404(
            Job.objects.select_related("category").annotate(bid_count=Count("bids")),
            id=job_id,
        )
        contract = Contract.objects.filter(job=job).only("id").first()
        if job.client != request.user:
            return Response(
                {"detail": "You do not have permission."},
                status=403,
            )

        bids = (
            Bid.objects.filter(job=job)
            .select_related("freelancer")
            .prefetch_related(
                "freelancer__freelancer_profile__portfolio_items",
                "freelancer__freelancer_profile__portfolio_items__files",
            )
        )

        return Response(
            {
                "job": ClientJobDetailsSerializer(job).data,
                "contractId": contract.id if contract else None,
                "bids": ClientJobBidSerializer(bids, many=True).data,
            }
        )


class CancelJobView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def post(self, request, job_id):
        job = get_object_or_404(
            Job,
            id=job_id,
            client=request.user,
        )

        if job.status != Job.Status.OPEN:
            return Response(
                {"detail": "Only open jobs can be cancelled."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        Bid.objects.filter(
            job=job,
            status=Bid.Status.PENDING,
        ).update(status=Bid.Status.REJECTED)

        job.status = Job.Status.CANCELLED
        job.save(update_fields=["status"])

        return Response(
            {"message": "Job cancelled successfully."},
            status=status.HTTP_200_OK,
        )


class FreelancerJobListView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        freelancer = request.user

        active_bid = Bid.objects.filter(
            job=OuterRef("pk"),
            freelancer=freelancer,
            status__in=["pending", "accepted"],
        )

        jobs = (
            Job.objects.filter(status="open")
            .annotate(has_active_bid=Exists(active_bid))
            .filter(has_active_bid=False)
            .select_related("client", "category")
            .prefetch_related("bids")
        )

        search = request.GET.get("search", "").strip()
        category = request.GET.get("category", "")
        budget = request.GET.get("budget", "")
        sort = request.GET.get("sort", "newest")

        if search:
            jobs = jobs.filter(
                Q(title__icontains=search)
                | Q(description__icontains=search)
                | Q(category__name__icontains=search)
                | Q(client__first_name__icontains=search)
                | Q(client__last_name__icontains=search)
            )

        if category:
            jobs = jobs.filter(category__name=category)

        if budget == "10000":
            jobs = jobs.filter(budget_max__lte=10000)

        elif budget == "25000":
            jobs = jobs.filter(
                budget_min__gte=10000,
                budget_max__lte=25000,
            )

        elif budget == "50000":
            jobs = jobs.filter(
                budget_min__gte=25000,
                budget_max__lte=50000,
            )

        elif budget == "50001":
            jobs = jobs.filter(budget_min__gt=50000)

        if sort == "budget_high":
            jobs = jobs.order_by("-budget_max")

        elif sort == "budget_low":
            jobs = jobs.order_by("budget_min")

        elif sort == "deadline":
            jobs = jobs.order_by("deadline")

        else:
            jobs = jobs.order_by("-created_at")

        paginator = FreelancerJobPagination()
        page = paginator.paginate_queryset(jobs, request)

        serializer = FreelancerJobListSerializer(page, many=True)

        return paginator.get_paginated_response(serializer.data)


class FreelancerJobDetailView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request, job_id):

        job = get_object_or_404(
            Job.objects.select_related(
                "client",
                "category",
            ).prefetch_related(
                "bids",
            ),
            id=job_id,
        )

        serializer = FreelancerJobDetailSerializer(job)

        return Response(serializer.data)


class FeaturedJobsView(ListAPIView):
    """
    GET /api/jobs/featured/
    Public. Returns the 6 most recently posted open jobs, for the landing page.
    """

    serializer_class = FeaturedJobSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        return (
            Job.objects.filter(status=Job.Status.OPEN)
            .select_related("category")
            .order_by("-created_at")[:6]
        )


class JobListView(ListAPIView):
    """
    GET /api/jobs/  (exact path TBD — see urls.py note)
    Public. Browse-jobs page: search, filter, sort, paginate open jobs.

    Query params:
      q          - free-text search against title/description
      category   - exact Category.name match (e.g. "Frontend")
      budget     - one of BUDGET_BUCKETS keys, bucketed on budget_max
      duration   - one of DURATION_BUCKETS keys, bucketed on days-until-deadline
      sort       - newest (default) | oldest | budget_high | budget_low | proposals
      page, page_size
    """

    serializer_class = JobListSerializer
    permission_classes = [AllowAny]
    pagination_class = JobsPagination

    def get_queryset(self):

        BUDGET_BUCKETS = {
            "Under ₹10k": (None, 10000),
            "₹10k - ₹25k": (10000, 25000),
            "₹25k - ₹50k": (25000, 50000),
            "₹50k+": (50000, None),
        }

        DURATION_BUCKETS = {
            "Less than 1 Week": (0, 7),
            "1 - 4 Weeks": (7, 28),
            "1 - 3 Months": (28, 90),
            "3+ Months": (90, None),
        }
        qs = (
            Job.objects.filter(status=Job.Status.OPEN)
            .select_related("category", "client", "client__client_profile")
            .annotate(
                active_bid_count=Count(
                    "bids", filter=~Q(bids__status=Bid.Status.WITHDRAWN)
                )
            )
        )

        params = self.request.query_params

        search = params.get("q", "").strip()
        if search:
            qs = qs.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )

        category = params.get("category", "").strip()
        if category:
            qs = qs.filter(category__name=category)

        budget = params.get("budget", "").strip()
        if budget in BUDGET_BUCKETS:
            low, high = BUDGET_BUCKETS[budget]
            if low is not None:
                qs = qs.filter(budget_max__gte=low)
            if high is not None:
                qs = qs.filter(budget_max__lte=high)

        duration = params.get("duration", "").strip()
        if duration in DURATION_BUCKETS:
            low, high = DURATION_BUCKETS[duration]
            today = date.today()
            qs = qs.filter(deadline__isnull=False)
            if low is not None:
                qs = qs.filter(deadline__gte=today + timedelta(days=low))
            if high is not None:
                qs = qs.filter(deadline__lte=today + timedelta(days=high))

        sort = params.get("sort", "newest")
        sort_map = {
            "newest": "-created_at",
            "oldest": "created_at",
            "budget_high": "-budget_max",
            "budget_low": "budget_min",
            "proposals": "-active_bid_count",
        }
        qs = qs.order_by(sort_map.get(sort, "-created_at"))

        return qs
