from django.shortcuts import get_object_or_404

from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.generics import ListAPIView
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.exceptions import ValidationError

from apps.contracts.models import Contract
from apps.users.models import User
from .models import Review
from .serializers import ReviewSerializer, TestimonialSerializer
from apps.users.permissions import IsOwner

# TODO Phase 3: implement views for Reviews


class ReviewView(APIView):
    permission_classes = [IsAuthenticated, IsOwner]

    def post(self, request, contract_id):
        contract = get_object_or_404(
            Contract.objects.select_related(
                "job",
                "freelancer",
                "client",
            ),
            id=contract_id,
        )

        if contract.status != Contract.Status.COMPLETED:
            raise ValidationError(
                {"detail": "Reviews can only be submitted after completion."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Client reviewing freelancer
        if request.user == contract.client:
            given_to_id = contract.freelancer.id

        # Freelancer reviewing client
        elif request.user == contract.freelancer:
            given_to_id = contract.client.id

        else:
            raise ValidationError(
                {"detail": "You are not part of this contract."},
                status=status.HTTP_403_FORBIDDEN,
            )

        if Review.objects.filter(
            contract=contract,
            given_by_id=request.user,
        ).exists():
            raise ValidationError(
                {"detail": "You have already reviewed this contract."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = ReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        serializer.save(
            contract=contract,
            given_by_id=User.objects.filter(
                email=request.user
            ).first().id,
            given_to_id=given_to_id, 
        )

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def patch(self, request, contract_id):
        contract = get_object_or_404(
            Contract.objects.select_related(
                "job",
                "freelancer",
                "client",
            ),
            id=contract_id,
        )

        if contract.status != Contract.Status.COMPLETED:
            raise ValidationError(
                {"detail": "Reviews can only be submitted after completion."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        review = get_object_or_404(
            Review,
            contract_id=contract_id,
            given_by_id=request.user,
        )

        serializer = ReviewSerializer(
            review,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(serializer.data)
class TestimonialsView(ListAPIView):
    """
    GET /api/reviews/testimonials/
    Public. Returns the 6 highest-rated reviews with a written comment,
    in either direction (client→freelancer or freelancer→client).
    """

    serializer_class = TestimonialSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        return (
            Review.objects.exclude(comment="")
            .select_related("given_by")
            .order_by("-rating", "-created_at")[:3]
        )
