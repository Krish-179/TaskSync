from django.utils.timesince import timesince
from rest_framework import serializers
from apps.jobs.models import Job
from apps.reviews.models import Review
from .models import SubmissionFile, Submission, Contract
from core.storage import get_signed_url


class ClientContractSerializer(serializers.ModelSerializer):
    jobTitle = serializers.CharField(source="job.title")
    freelancer_first_name = serializers.CharField(source="freelancer.first_name")
    freelancer_last_name = serializers.CharField(source="freelancer.last_name")
    deadline = serializers.DateField(source="job.deadline")

    class Meta:
        model = Contract
        fields = (
            "id",
            "jobTitle",
            "freelancer_first_name",
            "freelancer_last_name",
            "agreed_price",
            "deadline",
            "status",
        )

    def get_status(self, obj):
        if obj.status == Job.Status.IN_PROGRESS:
            return "active"

        if obj.status == Job.Status.COMPLETED:
            return "completed"

        if getattr(obj.accepted_bid, "is_delivered", False):
            return "delivered"

        if getattr(obj.accepted_bid, "is_disputed", False):
            return "disputed"

        return "active"


class ContractDetailsSerializer(serializers.ModelSerializer):
    jobTitle = serializers.CharField(source="job.title")
    deadline = serializers.DateField(source="job.deadline")
    freelancer = serializers.SerializerMethodField()

    class Meta:
        model = Contract
        fields = (
            "id",
            "jobTitle",
            "freelancer",
            "agreed_price",
            "deadline",
            "status",
            "created_at",
        )

    def get_freelancer(self, obj):
        user = obj.freelancer

        return {
            "id": user.id,
            "name": f"{user.first_name} {user.last_name}",
            "avatar": user.avatar_url,
        }


class SubmissionFileSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="original_filename")
    size = serializers.SerializerMethodField()
    url = serializers.SerializerMethodField()

    class Meta:
        model = SubmissionFile
        fields = ["id", "name", "size", "url"]

    def get_size(self, obj):
        return obj.file_size_bytes

    def get_url(self, obj):
        return get_signed_url(obj.storage_path)


class SubmissionSerializer(serializers.ModelSerializer):
    createdAt = serializers.DateTimeField(source="created_at")
    isLatest = serializers.SerializerMethodField()

    files = SubmissionFileSerializer(many=True, read_only=True)

    class Meta:
        model = Submission
        fields = (
            "id",
            "note",
            "status",
            "isLatest",
            "createdAt",
            "revision_feedback",
            "files",
        )

    def get_isLatest(self, obj):
        latest = self.context.get("latest_submission")
        return latest and latest.id == obj.id


class RequestRevisionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Submission
        fields = ("revision_feedback",)

    def validate_revision_feedback(self, value):
        value = value.strip()

        if not value:
            raise serializers.ValidationError(
                "Please provide feedback for the freelancer."
            )

        return value


class FreelancerContractListSerializer(serializers.ModelSerializer):
    title = serializers.CharField(source="job.title")
    client_name = serializers.SerializerMethodField()
    value = serializers.DecimalField(
        source="agreed_price", max_digits=10, decimal_places=2
    )
    started_at = serializers.SerializerMethodField()
    deadline = serializers.DateField(source="job.deadline")
    created_at = serializers.DateTimeField()
    status = serializers.CharField()

    class Meta:
        model = Contract
        fields = [
            "id",
            "title",
            "client_name",
            "value",
            "status",
            "started_at",
            "deadline",
            "created_at",
        ]

    def get_client_name(self, obj):
        return f"{obj.client.first_name} {obj.client.last_name}"

    def get_started_at(self, obj):
        return f"{timesince(obj.created_at)} ago"


class FreelancerSubmissionFileSerializer(serializers.ModelSerializer):
    size = serializers.SerializerMethodField()
    type = serializers.SerializerMethodField()
    url = serializers.SerializerMethodField()
    file = serializers.CharField(source="storage_path")
    name = serializers.CharField(source="original_filename")

    class Meta:
        model = SubmissionFile
        fields = [
            "id",
            "name",
            "url",
            "file",
            "size",
            "type",
        ]

    def get_size(self, obj):
        return obj.file_size_bytes

    def get_type(self, obj):
        return obj.original_filename.split(".")[-1]

    def get_url(self, obj):
        return get_signed_url(obj.storage_path)


class FreelancerSubmissionSerializer(serializers.ModelSerializer):
    submitted_at = serializers.SerializerMethodField()
    files = FreelancerSubmissionFileSerializer(many=True)

    class Meta:
        model = Submission
        fields = [
            "id",
            "submitted_at",
            "is_latest",
            "status",
            "created_at",
            "note",
            "revision_feedback",
            "files",
        ]

    def get_submitted_at(self, obj):
        return f"{timesince(obj.created_at)} ago"


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = [
            "id",
            "rating",
            "comment",
            "created_at",
        ]


class FreelancerContractDetailSerializer(serializers.ModelSerializer):
    client_name = serializers.SerializerMethodField()

    current_step = serializers.SerializerMethodField()

    title = serializers.CharField(source="job.title")

    value = serializers.DecimalField(
        source="agreed_price",
        max_digits=10,
        decimal_places=2,
    )

    description = serializers.CharField(source="job.description")

    submissions = serializers.SerializerMethodField()

    my_review = serializers.SerializerMethodField()

    client_review = serializers.SerializerMethodField()

    deadline = serializers.DateField(source="bid.delivery_date")

    class Meta:
        model = Contract
        fields = [
            "id",
            "title",
            "client_name",
            "status",
            "value",
            "created_at",
            "deadline",
            "current_step",
            "description",
            "submissions",
            "my_review",
            "client_review",
        ]

    def get_current_step(self, obj):
        current_step = 1

        submissions = obj.submissions.all()

        if submissions.exists():
            current_step = 2

        if submissions.filter(status=Submission.Status.APPROVED).exists():
            current_step = 3

        if hasattr(obj, "escrow_payment") and obj.escrow_payment.status == "released":
            current_step = 4

        return current_step

    def get_client_name(self, obj):
        return f"{obj.client.first_name} {obj.client.last_name}"

    def get_submissions(self, obj):
        return FreelancerSubmissionSerializer(
            obj.submissions.all(),
            many=True,
        ).data

    def get_my_review(self, obj):
        review = Review.objects.filter(
            contract=obj,
            given_by=obj.freelancer,
        ).first()

        return ReviewSerializer(review).data if review else None

    def get_client_review(self, obj):
        review = Review.objects.filter(
            contract=obj,
            given_by=obj.client,
        ).first()

        return ReviewSerializer(review).data if review else None


class SubmissionFileSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = SubmissionFile
        fields = (
            "id",
            "original_filename",
            "content_type",
            "file_size_bytes",
            "url",
        )

    def get_url(self, obj):
        return get_signed_url(obj.storage_path)


class WorkSubmissionSerializer(serializers.ModelSerializer):
    files = SubmissionFileSerializer(many=True, read_only=True)

    class Meta:
        model = Submission
        fields = (
            "id",
            "note",
            "created_at",
            "revision_feedback",
            "files",
        )
