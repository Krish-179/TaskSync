from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.exceptions import ValidationError
from rest_framework_simplejwt.views import TokenObtainPairView
from django.db.models import Avg, Sum
from django.db import transaction
from django.shortcuts import get_object_or_404
from .models import (
    CreditTransaction,
    CreditWallet,
    FreelancerProfile,
    PortfolioFile,
    PortfolioItem,
)
from apps.contracts.models import Contract
from apps.bids.models import Bid
from apps.jobs.models import Job
from .credit_package import CREDIT_PACKAGES
from apps.reviews.models import Review
from apps.payments.models import EscrowPayment
from .serializers import CreditTransactionSerializer
from .pagination import CreditTransactionPagination
from .permissions import IsClient, IsFreelancer, IsOwner
from core.storage import upload_attachment, delete_attachment
from apps.helper import get_client_dashboard
from .otp import (
    send_signup_otp,
    verify_signup_otp,
    resend_signup_otp,
    resend_password_reset_otp,
)

from .serializers import (
    FreelancerProfileSerializer,
    FreelancerDashboardSerializer,
    ChangePasswordSerializer,
    EmailTokenObtainPairSerializer,
    RegisterSerializer,
    FreelancerProfileUpdateSerializer,
    ClientProfileSerializer,
    ClientProfileUpdateSerializer,
    ClientAccountDeleteSerializer,
    FreelancerCreditSerializer,
    VerifyOTPSerializer,
    ForgotPasswordSerializer,
    VerifyResetOTPSerializer,
    ResetPasswordSerializer,
    UserSerializer,
    FreelancerPortfolioSerializer,
)


def _tokens_for_user(user):
    """Same token shape as login, reused here so register can auto-log-in
    the user instead of forcing a second request right after signup."""
    refresh = RefreshToken.for_user(user)
    refresh["role"] = user.role
    refresh["user_id"] = str(user.id)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
    }


class RegisterView(APIView):
    """
    POST /api/auth/register/
    Body: { "email": "...", "password": "...", "role": "client" | "freelancer" }
    Returns: { "user": {...}, "access": "...", "refresh": "..." }

    Public endpoint — anyone can call this without being logged in already,
    which is why it overrides the project-wide default permission
    (IsAuthenticated) with AllowAny.

    Also logs the user straight in (returns tokens), so the frontend doesn't
    need a second round-trip to /login/ right after signing up.
    """

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        validated_data = serializer.validated_data

        send_signup_otp(
            validated_data["email"],
            validated_data,
        )

        return Response(
            {"message": "OTP sent to your email."}, status=status.HTTP_200_OK
        )


class ResendResetOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")

        if not resend_password_reset_otp(email):
            return Response(
                {"detail": "Password reset session expired. Start again."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {"message": "OTP resent successfully."},
            status=status.HTTP_200_OK,
        )


class ResendOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")

        if not resend_signup_otp(email):
            return Response(
                {"detail": "OTP expired. Please register again."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {"message": "OTP resent successfully."},
            status=status.HTTP_200_OK,
        )


class VerifyOTPView(APIView):

    permission_classes = [AllowAny]

    def post(self, request):

        request.data["otp"] = "".join(request.data.get("otp"))

        serializer = VerifyOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]
        otp = serializer.validated_data["otp"]

        data = verify_signup_otp(email, otp)

        if not data:
            return Response(
                {"detail": "Invalid or expired OTP."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        register_serializer = RegisterSerializer(data=data)
        register_serializer.is_valid(raise_exception=True)

        user = register_serializer.save()

        return Response(
            {
                **_tokens_for_user(user),
            },
            status=status.HTTP_201_CREATED,
        )


class ForgotPasswordView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ForgotPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            {"message": "OTP sent successfully."},
            status=status.HTTP_200_OK,
        )


class VerifyResetOTPView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = VerifyResetOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        return Response(
            {"message": "OTP verified successfully."},
            status=status.HTTP_200_OK,
        )


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request):
        serializer = ChangePasswordSerializer(
            data=request.data,
            context={"request": request},
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            {"message": "Password changed successfully."},
            status=status.HTTP_200_OK,
        )


class ResetPasswordView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ResetPasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            {"message": "Password reset successfully."},
            status=status.HTTP_200_OK,
        )


class EmailTokenObtainPairView(TokenObtainPairView):
    """
    POST /api/auth/login/
    Body: { "email": "...", "password": "..." }
    Returns: { "access": "...", "refresh": "...", "user_id": "...", "role": "...", "email": "..." }

    Also public — you can't be logged in yet if you're trying to log in.
    """

    permission_classes = [AllowAny]
    serializer_class = EmailTokenObtainPairSerializer


class ClientDeleteAccountView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]
    serializer_class = ClientAccountDeleteSerializer

    def delete(self, request):
        user = request.user
        serializer = self.serializer_class(data=request.data)
        serializer.is_valid(raise_exception=True)
        if user.check_password(serializer.validated_data["password"]):
            user.is_active = False
            user.save()
            return Response(
                {"detail": "Account deleted successfully."}, status=status.HTTP_200_OK
            )
        return Response(
            {"password": ["Incorrect password."]}, status=status.HTTP_400_BAD_REQUEST
        )


class ClientProfileView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]
    serializer_class = ClientProfileSerializer

    def get(self, request):
        profile = request.user.client_profile
        serializer = ClientProfileSerializer(profile)
        return Response(serializer.data)


class ClientProfileUpdateView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]
    serializer_class = ClientProfileUpdateSerializer

    def patch(self, request):
        data = request.user.client_profile
        serializer = ClientProfileUpdateSerializer(
            data, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=status.HTTP_200_OK)


class ClientDashboardView(APIView):
    permission_classes = [IsAuthenticated, IsClient, IsOwner]

    def get(self, request):
        return Response(get_client_dashboard(request.user))


class SidebarView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class FreelancerDashboardView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        freelancer = request.user

        stats = {
            "open_bids": Bid.objects.filter(
                freelancer=freelancer, status="pending"
            ).count(),
            "active_contracts": Contract.objects.filter(
                freelancer=freelancer, status="active"
            ).count(),
            "earnings": (
                EscrowPayment.objects.filter(
                    contract__freelancer=freelancer, status="released"
                ).aggregate(total=Sum("amount"))["total"]
                or 0
            ),
            "rating": (
                Review.objects.filter(contract__freelancer=freelancer).aggregate(
                    avg=Avg("rating")
                )["avg"]
                or 0
            ),
        }
        active_bid_job_ids = Bid.objects.filter(
            freelancer=freelancer,
            status__in=["pending", "accepted"],
        ).values_list("job_id", flat=True)

        recommended_jobs = [
            {
                "id": job.id,
                "title": job.title,
                "client": job.client.get_full_name(),
                "budget_min": job.budget_min,
                "budget_max": job.budget_max,
                "deadline": job.deadline,
            }
            for job in (
                Job.objects.filter(status="open")
                .exclude(id__in=active_bid_job_ids)
                .select_related("client")
                .order_by("-updated_at")[:3]
            )
        ]

        recent_bids = [
            {
                "id": bid.id,
                "job_title": bid.job.title,
                "job_id": bid.job.id,
                "price": bid.price,
                "contract_id": bid.contract.id if hasattr(bid, "contract") else None,
                "delivery_date": bid.delivery_date,
                "status": bid.status,
            }
            for bid in (
                Bid.objects.filter(freelancer=freelancer)
                .select_related("job", "contract")
                .order_by("-updated_at")[:3]
            )
        ]

        contract_overview = {
            "active": Contract.objects.filter(
                freelancer=freelancer, status="active"
            ).count(),
            "delivered": Contract.objects.filter(
                freelancer=freelancer, status="delivered"
            ).count(),
            "completed": Contract.objects.filter(
                freelancer=freelancer, status="completed"
            ).count(),
        }

        data = {
            "stats": stats,
            "recommended_jobs": recommended_jobs,
            "recent_bids": recent_bids,
            "contract_overview": contract_overview,
        }

        return Response(
            {
                "data": FreelancerDashboardSerializer(data).data,
                "user": UserSerializer(request.user).data,
            }
        )


class FreelancerCreditsView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        wallet = CreditWallet.objects.get(freelancer=request.user)

        serializer = FreelancerCreditSerializer(
            {
                "bid_credits": wallet.balance,
            }
        )

        return Response(serializer.data)


class FreelancerCreditHistoryView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        wallet = request.user.credit_wallet

        queryset = CreditTransaction.objects.filter(
            wallet=wallet,
        )

        paginator = CreditTransactionPagination()
        page = paginator.paginate_queryset(queryset, request)

        serializer = CreditTransactionSerializer(
            page,
            many=True,
        )

        return paginator.get_paginated_response(
            {
                "packages": CREDIT_PACKAGES,
                "transactions": serializer.data,
            }
        )


class PurchaseCreditsView(APIView):
    """
    POST /api/users/credits/purchase/
    Body: { "package_id": 1 }
    Freelancer-only. No payment gateway — instantly credits the wallet and
    logs a PURCHASE transaction, as if payment already succeeded.
    """

    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def post(self, request):
        package_id = request.data.get("package_id")

        package = next((p for p in CREDIT_PACKAGES if p["id"] == package_id), None)
        if package is None:
            raise ValidationError("Invalid package selected.")

        with transaction.atomic():
            wallet = CreditWallet.objects.select_for_update().get(
                freelancer=request.user
            )

            wallet.balance += package["credits"]
            wallet.save(update_fields=["balance", "updated_at"])

            CreditTransaction.objects.create(
                wallet=wallet,
                type=CreditTransaction.Type.PURCHASE,
                amount=package["credits"],
            )

        return Response(
            {"balance": wallet.balance, "credits_added": package["credits"]},
            status=200,
        )


class FreelancerProfileView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def get(self, request):
        profile = get_object_or_404(
            FreelancerProfile.objects.prefetch_related(
                "portfolio_items",
            ),
            user=request.user,
        )

        serializer = FreelancerProfileSerializer(profile)

        return Response(serializer.data)

    def patch(self, request):
        profile = get_object_or_404(
            FreelancerProfile,
            user=request.user,
        )

        serializer = FreelancerProfileUpdateSerializer(
            profile,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(serializer.data)


class FreelancerPortfolioView(APIView):
    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def post(self, request):
        profile = get_object_or_404(
            FreelancerProfile,
            user=request.user,
        )

        serializer = FreelancerPortfolioSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        portfolio = serializer.save(freelancer_profile=profile)

        for file in request.FILES.getlist("files"):
            storage_path = upload_attachment(
                file=file,
                folder="portfolio",
                max_size_mb=5,
                allowed_extensions={"jpg", "jpeg", "png", "webp", "pdf", "mp4", "mp3"},
            ).get("storage_path")

            PortfolioFile.objects.create(
                portfolio_item=portfolio,
                original_filename=file.name,
                storage_path=storage_path,
                file_size_bytes=file.size,
                content_type=file.content_type,
            )

        return Response(
            FreelancerPortfolioSerializer(portfolio).data,
            status=status.HTTP_201_CREATED,
        )

    def patch(self, request, portfolio_id):
        profile = get_object_or_404(
            FreelancerProfile,
            user=request.user,
        )

        portfolio = get_object_or_404(
            PortfolioItem,
            id=portfolio_id,
            freelancer_profile=profile,
        )

        serializer = FreelancerPortfolioSerializer(
            portfolio,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        # Upload newly added files
        for file in request.FILES.getlist("files"):
            storage_path = upload_attachment(
                file=file,
                folder="portfolio",
                max_size_mb=5,
                allowed_extensions={"jpg", "jpeg", "png", "webp", "pdf", "mp4", "mp3"},
            ).get("storage_path")

            PortfolioFile.objects.create(
                portfolio_item=portfolio,
                original_filename=file.name,
                storage_path=storage_path,
                file_size_bytes=file.size,
                content_type=file.content_type,
            )

        # Delete selected files
        remove_ids = request.data.getlist("remove_files")

        if remove_ids:
            files = PortfolioFile.objects.filter(
                id__in=remove_ids,
                portfolio_item=portfolio,
            )

            for file in files:
                delete_attachment(file.storage_path)

            files.delete()

        return Response(FreelancerPortfolioSerializer(portfolio).data)

    def delete(self, request, portfolio_id):
        profile = get_object_or_404(
            FreelancerProfile,
            user=request.user,
        )

        portfolio = get_object_or_404(
            PortfolioItem,
            id=portfolio_id,
            freelancer_profile=profile,
        )

        # Delete files from Supabase Storage
        for file in portfolio.files.all():
            delete_attachment(file.storage_path)

        # Delete portfolio (PortfolioFiles will be deleted automatically
        # because of CASCADE)
        portfolio.delete()

        return Response(status=status.HTTP_204_NO_CONTENT)


class AvatarView(APIView):
    permission_classes = [IsAuthenticated, IsOwner]

    def patch(self, request):
        avatar = request.FILES.get("avatar")

        if not avatar:
            raise ValidationError({"detail": ["Please select an image."]})

        storage_path = upload_attachment(
            file=avatar,
            folder="avatars",
            max_size_mb=5,
            allowed_extensions={"jpg", "jpeg", "png", "webp"},
        )["storage_path"]

        if request.user.avatar_url:
            delete_attachment(request.user.avatar_url)

        request.user.avatar_url = storage_path
        request.user.save(update_fields=["avatar_url"])

        return Response(
            {
                "avatar_url": request.user.avatar_url,
            }
        )


class PlatformStatsView(APIView):

    permission_classes = [AllowAny]

    def get(self, request):
        total_jobs = Job.objects.count()

        avg_rating = Review.objects.aggregate(avg=Avg("rating"))["avg"] or 0

        total_contracts = Contract.objects.count()
        completed_contracts = Contract.objects.filter(
            status=Contract.Status.COMPLETED
        ).count()
        success_rate = (
            round((completed_contracts / total_contracts) * 100)
            if total_contracts
            else 0
        )

        total_freelancers = FreelancerProfile.objects.count()

        return Response(
            {
                "projects_posted": total_jobs,
                "average_rating": round(float(avg_rating), 1),
                "successful_contracts_pct": success_rate,
                "freelancers_count": total_freelancers,
            }
        )


class CompletePayoutSetupView(APIView):
    """
    POST /api/users/freelancer-profile/complete-payout-setup/
    Freelancer-only. One-click, no gateway — just flips the existing
    stripe_onboarding_complete flag to True to mark payout setup as done.
    """

    permission_classes = [IsAuthenticated, IsFreelancer, IsOwner]

    def post(self, request):
        try:
            profile = FreelancerProfile.objects.get(user=request.user)
        except FreelancerProfile.DoesNotExist:
            return Response({"detail": "Freelancer profile not found."}, status=404)

        if not profile.stripe_onboarding_complete:
            profile.stripe_onboarding_complete = True
            profile.save(update_fields=["stripe_onboarding_complete"])

        return Response(
            {"onboarding_complete": profile.stripe_onboarding_complete},
            status=200,
        )
