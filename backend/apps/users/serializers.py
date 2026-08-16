from django.db import transaction
from django.core.cache import cache
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import (
    ClientProfile,
    CreditWallet,
    CreditTransaction,
    FreelancerProfile,
    User,
    PortfolioItem,
    PortfolioFile,
)
from apps.reviews.models import Review
from apps.contracts.models import Contract
from apps.jobs.models import Job
from core.storage import get_signed_url
from .otp import verify_password_reset_otp, send_password_reset_otp

# One-time signup bonus given to freelancers only (per project decision:
# "Credits: one-time signup bonus only, always paid after that").
SIGNUP_BONUS_CREDITS = 5


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    role = serializers.ChoiceField(choices=User.Role.choices)
    first_name = serializers.CharField(required=True, allow_blank=False, max_length=150)
    last_name = serializers.CharField(required=True, allow_blank=False, max_length=150)
    company_name = serializers.CharField(
        required=False, allow_blank=True, max_length=120
    )
    bio = serializers.CharField(required=False, allow_blank=True)
    skills = serializers.ListField(
        child=serializers.CharField(max_length=50), required=False, default=list
    )

    class Meta:
        model = User
        # No `username` field here on purpose — UserManager.create_user()
        # auto-sets username = email, so it's never user-supplied input.
        fields = [
            "id",
            "email",
            "password",
            "role",
            "first_name",
            "last_name",
            "skills",
            "bio",
            "company_name",
        ]
        read_only_fields = ["id"]

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value

    def _validate_client_fields(self, attrs):
        company_name = (attrs.get("company_name") or "").strip()
        if not company_name:
            raise serializers.ValidationError(
                {"company_name": "Business name is required for client accounts."}
            )

    def _validate_freelancer_fields(self, attrs):
        bio = (attrs.get("bio") or "").strip()
        skills = attrs.get("skills") or []

        errors = {}
        if not bio:
            errors["bio"] = "Bio is required for freelancer accounts."
        if not skills:
            errors["skills"] = "At least one skill is required for freelancer accounts."
        if errors:
            raise serializers.ValidationError(errors)

    def validate(self, attrs):
        role = attrs.get("role")
        if role == User.Role.CLIENT:
            self._validate_client_fields(attrs)
        elif role == User.Role.FREELANCER:
            self._validate_freelancer_fields(attrs)
        return attrs

    @transaction.atomic
    def create(self, validated_data):
        password = validated_data.pop("password")
        role = validated_data["role"]
        company_name = validated_data.pop("company_name", "")
        bio = validated_data.pop("bio", "")
        skills = validated_data.pop("skills", [])

        # create_user(email, password, **extra_fields) — role passes through
        # extra_fields and lands on the model since it's a real field on User.
        user = User.objects.create_user(password=password, **validated_data)

        if role == User.Role.CLIENT:
            ClientProfile.objects.create(user=user, company_name=company_name.strip())
        elif role == User.Role.FREELANCER:
            FreelancerProfile.objects.create(user=user, bio=bio, skills=skills)
            CreditWallet.objects.create(
                freelancer=user,
                balance=SIGNUP_BONUS_CREDITS,
                signup_bonus_granted=True,
            )

        return user


class VerifyOTPSerializer(serializers.Serializer):
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=6)


class ClientProfileSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(source="user.first_name")
    last_name = serializers.CharField(source="user.last_name")
    email = serializers.CharField(source="user.email")
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = ClientProfile
        fields = (
            "first_name",
            "last_name",
            "email",
            "avatar_url",
            "company_name",
            "rating_avg",
            "rating_count",
            "jobs_posted_count",
        )
        read_only_fields = ("email", "rating_avg", "rating_count", "jobs_posted_count")

    def get_avatar_url(self, obj):
        if obj.user.avatar_url:
            return get_signed_url(obj.user.avatar_url)
        return obj.user.avatar_url


class ClientProfileUpdateSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(source="user.first_name")
    last_name = serializers.CharField(source="user.last_name")
    avatar_url = serializers.URLField(source="user.avatar_url")
    company_name = serializers.CharField()

    class Meta:
        model = ClientProfile
        fields = ("first_name", "last_name", "avatar_url", "company_name")

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", {})
        user = instance.user

        if "first_name" in user_data:
            user.first_name = user_data["first_name"]

        if "last_name" in user_data:
            user.last_name = user_data["last_name"]

        if "avatar_url" in user_data:
            user.avatar_url = user_data["avatar_url"]

        user.save()

        return super().update(instance, validated_data)


class ClientAccountDeleteSerializer(serializers.Serializer):
    password = serializers.CharField(
        write_only=True, required=True, trim_whitespace=True
    )

    class Meta:
        model = ClientProfile
        fields = "password"


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    """
    simplejwt's default serializer expects USERNAME_FIELD, which is already
    "email" on our custom User model — so login-by-email works out of the
    box. We only override this to add `role` and `user_id` into the token
    response body, so the frontend doesn't need a second request just to
    know who logged in.
    """

    def validate(self, attrs):
        data = super().validate(attrs)
        if self.user.is_staff or self.user.is_superuser or self.user.role == "admin":
            raise serializers.ValidationError("ADMIN_ACCOUNTS_MUST_USE_DJANGO_ADMIN")
        data["user_id"] = str(self.user.id)
        data["role"] = self.user.role
        data["email"] = self.user.email
        return data


class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def validate_email(self, value):
        try:
            self.user = User.objects.get(email__iexact=value)
        except User.DoesNotExist:
            raise serializers.ValidationError("No account found with this email.")

        return value

    def save(self):
        send_password_reset_otp(self.user.email)


class VerifyResetOTPSerializer(serializers.Serializer):
    email = serializers.EmailField()
    otp = serializers.CharField(min_length=6, max_length=6)

    def validate(self, attrs):
        email = attrs["email"]
        otp = attrs["otp"]

        if not verify_password_reset_otp(email, otp):
            raise serializers.ValidationError({"otp": "Invalid or expired OTP."})

        return attrs


class ResetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(
        write_only=True,
        min_length=8,
        validators=[validate_password],
    )

    def validate(self, attrs):
        email = attrs["email"]

        if not cache.get(f"reset_verified:{email}"):
            raise serializers.ValidationError("Password reset session has expired.")

        return attrs

    def save(self):
        email = self.validated_data["email"]
        password = self.validated_data["password"]

        user = User.objects.get(email__iexact=email)
        user.set_password(password)
        user.save(update_fields=["password"])

        cache.delete(f"reset_verified:{email}")

        return user


class UserSerializer(serializers.ModelSerializer):
    avatar_url = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = (
            "id",
            "first_name",
            "last_name",
            "avatar_url",
            "role",
        )

    def get_avatar_url(self, obj):
        if obj.avatar_url:
            return get_signed_url(obj.avatar_url)
        return None


class ClientJobSerializer(serializers.ModelSerializer):
    bid_count = serializers.IntegerField(
        source="bids.count",
        read_only=True,
    )

    class Meta:
        model = Job
        fields = ("id", "title", "budget_min", "budget_max", "status", "bid_count")


class ClientDashboardContractSerializer(serializers.ModelSerializer):
    freelancer_first_name = serializers.CharField(source="freelancer.first_name")
    freelancer_last_name = serializers.CharField(source="freelancer.last_name")
    job_title = serializers.CharField(source="job.title")

    class Meta:
        model = Contract
        fields = (
            "id",
            "job_title",
            "freelancer_first_name",
            "freelancer_last_name",
            "agreed_price",
            "status",
        )


class PortfolioFileSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = PortfolioFile
        fields = (
            "id",
            "storage_path",
            "original_filename",
            "file_size_bytes",
            "url",
            "content_type",
            "uploaded_at",
        )

    def get_url(self, obj):
        return get_signed_url(obj.storage_path)


class PortfolioSerializer(serializers.ModelSerializer):
    files = PortfolioFileSerializer(many=True, read_only=True)

    class Meta:
        model = PortfolioItem
        fields = (
            "id",
            "title",
            "description",
            "project_url",
            "files",
        )


class BidFreelancerSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    bio = serializers.CharField(source="freelancer_profile.bio")
    rating_avg = serializers.DecimalField(
        source="freelancer_profile.rating_avg",
        max_digits=3,
        decimal_places=2,
    )
    rating_count = serializers.IntegerField(source="freelancer_profile.rating_count")
    completed_jobs_count = serializers.IntegerField(
        source="freelancer_profile.completed_jobs_count"
    )
    skills = serializers.JSONField(source="freelancer_profile.skills")
    portfolio = PortfolioSerializer(
        source="freelancer_profile.portfolio_items",
        many=True,
        read_only=True,
    )

    class Meta:
        model = User
        fields = (
            "id",
            "name",
            "avatar_url",
            "bio",
            "rating_avg",
            "rating_count",
            "completed_jobs_count",
            "skills",
            "portfolio",
        )

    def get_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        user = self.context["request"].user

        if not user.check_password(attrs["current_password"]):
            raise serializers.ValidationError(
                {"current_password": "Current password is incorrect."}
            )

        if not attrs["new_password"].strip():
            raise serializers.ValidationError(
                {"new_password": "New password cannot be empty."}
            )

        if attrs["current_password"] == attrs["new_password"]:
            raise serializers.ValidationError(
                {
                    "new_password": "New password must be different from your current password."
                }
            )

        validate_password(attrs["new_password"], user)

        return attrs

    def save(self):
        user = self.context["request"].user
        user.set_password(self.validated_data["new_password"])
        user.save(update_fields=["password"])
        return user


class DashboardStatsSerializer(serializers.Serializer):
    open_bids = serializers.IntegerField()
    active_contracts = serializers.IntegerField()
    earnings = serializers.DecimalField(max_digits=12, decimal_places=2)
    rating = serializers.FloatField()


class RecommendedJobSerializer(serializers.Serializer):
    id = serializers.UUIDField()
    title = serializers.CharField()
    client = serializers.CharField()
    budget_min = serializers.DecimalField(max_digits=12, decimal_places=2)
    budget_max = serializers.DecimalField(max_digits=12, decimal_places=2)
    deadline = serializers.DateField()


class RecentBidSerializer(serializers.Serializer):
    id = serializers.UUIDField()
    job_title = serializers.CharField()
    job_id = serializers.UUIDField()
    price = serializers.DecimalField(max_digits=12, decimal_places=2)
    delivery_date = serializers.DateField()
    status = serializers.CharField()
    contract_id = serializers.UUIDField()


class ContractOverviewSerializer(serializers.Serializer):
    active = serializers.IntegerField()
    delivered = serializers.IntegerField()
    completed = serializers.IntegerField()


class FreelancerDashboardSerializer(serializers.Serializer):
    stats = DashboardStatsSerializer()
    recommended_jobs = RecommendedJobSerializer(many=True)
    recent_bids = RecentBidSerializer(many=True)
    contract_overview = ContractOverviewSerializer()


class FreelancerCreditSerializer(serializers.Serializer):
    bid_credits = serializers.IntegerField()


class CreditTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CreditTransaction
        fields = (
            "id",
            "type",
            "amount",
            "created_at",
        )


class ProfilePortfolioFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = PortfolioFile
        fields = (
            "id",
            "storage_path",
            "original_filename",
            "file_size_bytes",
            "content_type",
            "uploaded_at",
        )


class ProfilePortfolioSerializer(serializers.ModelSerializer):
    files = ProfilePortfolioFileSerializer(many=True, read_only=True)

    class Meta:
        model = PortfolioItem
        fields = ("id", "title", "description", "project_url", "files")


class FreelancerProfileSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(source="user.first_name")
    last_name = serializers.CharField(source="user.last_name")
    email = serializers.EmailField(source="user.email")
    avatar_url = serializers.SerializerMethodField()

    portfolio_items = ProfilePortfolioSerializer(many=True, read_only=True)

    class Meta:
        model = FreelancerProfile
        fields = (
            "first_name",
            "last_name",
            "email",
            "avatar_url",
            "bio",
            "skills",
            "stripe_onboarding_complete",
            "rating_avg",
            "rating_count",
            "completed_jobs_count",
            "portfolio_items",
        )

    def get_avatar_url(self, obj):
        if obj.user.avatar_url:
            return get_signed_url(obj.user.avatar_url)
        return obj.user.avatar_url


class FreelancerProfileUpdateSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(
        source="user.first_name",
        required=False,
    )

    last_name = serializers.CharField(
        source="user.last_name",
        required=False,
    )

    class Meta:
        model = FreelancerProfile
        fields = (
            "first_name",
            "last_name",
            "bio",
            "skills",
        )

    def update(self, instance, validated_data):
        user_data = validated_data.pop("user", {})

        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()

        if user_data:
            user = instance.user

            for attr, value in user_data.items():
                setattr(user, attr, value)

            user.save()

        return instance


class FreelancerPortfolioFileSerializer(serializers.ModelSerializer):
    class Meta:
        model = PortfolioFile
        fields = (
            "id",
            "original_filename",
            "storage_path",
        )


class FreelancerPortfolioSerializer(serializers.ModelSerializer):
    files = FreelancerPortfolioFileSerializer(many=True, read_only=True)

    class Meta:
        model = PortfolioItem
        fields = (
            "id",
            "title",
            "description",
            "project_url",
            "files",
        )


class PayoutSetupSerializer(serializers.ModelSerializer):
    class Meta:
        model = FreelancerProfile
        fields = ["stripe_onboarding_complete"]
        read_only_fields = ["stripe_onboarding_complete"]
