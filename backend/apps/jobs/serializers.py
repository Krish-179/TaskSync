from rest_framework import serializers
from .models import Category, Job
from django.utils.timesince import timesince
from apps.contracts.models import Contract
from apps.users.models import ClientProfile
from datetime import date
from django.utils.dateformat import format


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ("id", "name")


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model = Job
        fields = (
            "id",
            "category",
            "title",
            "description",
            "budget_min",
            "budget_max",
            "deadline",
        )
        read_only_fields = ("id",)

    def validate(self, attrs):
        budget_min = attrs.get(
            "budget_min",
            self.instance.budget_min if self.instance else None,
        )
        budget_max = attrs.get(
            "budget_max",
            self.instance.budget_max if self.instance else None,
        )

        if (
            budget_min is not None
            and budget_max is not None
            and budget_max < budget_min
        ):
            raise serializers.ValidationError(
                {
                    "budget_max": (
                        "Budget max must be greater than or equal to budget min."
                    )
                }
            )

        return attrs


class ClientJobSerializer(serializers.ModelSerializer):
    bid_count = serializers.IntegerField(read_only=True)
    category = serializers.CharField(source="category.name")
    created_at = serializers.SerializerMethodField()

    class Meta:
        model = Job
        fields = (
            "id",
            "title",
            "category",
            "budget_min",
            "budget_max",
            "bid_count",
            "deadline",
            "created_at",
            "status",
        )

    def get_created_at(self, obj):
        return f"{timesince(obj.created_at)} ago"


class ClientJobDetailsSerializer(serializers.ModelSerializer):
    category_id = serializers.UUIDField(source="category.id")
    category_name = serializers.CharField(source="category.name")
    bid_count = serializers.IntegerField(read_only=True)
    created_at = serializers.SerializerMethodField()
    updated_at = serializers.SerializerMethodField()

    class Meta:
        model = Job
        fields = (
            "id",
            "title",
            "description",
            "category_name",
            "category_id",
            "budget_min",
            "budget_max",
            "deadline",
            "bid_count",
            "status",
            "created_at",
            "updated_at",
        )

    def get_created_at(self, obj):
        return f"{timesince(obj.created_at)} ago"

    def get_updated_at(self, obj):
        return f"{timesince(obj.updated_at)} ago"


class FreelancerJobListSerializer(serializers.ModelSerializer):
    client_first_name = serializers.CharField(
        source="client.first_name", read_only=True
    )
    client_last_name = serializers.CharField(source="client.last_name", read_only=True)
    category = serializers.CharField(source="category.name", read_only=True)
    bid_count = serializers.SerializerMethodField()

    class Meta:
        model = Job
        fields = [
            "id",
            "title",
            "client_first_name",
            "client_last_name",
            "description",
            "category",
            "budget_min",
            "budget_max",
            "deadline",
            "bid_count",
        ]

    def get_bid_count(self, obj):
        return obj.bids.count()


from rest_framework import serializers
from apps.jobs.models import Job


class FreelancerJobDetailSerializer(serializers.ModelSerializer):
    client_first_name = serializers.CharField(
        source="client.first_name",
        read_only=True,
    )
    client_last_name = serializers.CharField(
        source="client.last_name",
        read_only=True,
    )

    category = serializers.CharField(
        source="category.name",
        read_only=True,
    )

    bid_count = serializers.SerializerMethodField()
    created_at = serializers.SerializerMethodField()
    client = serializers.SerializerMethodField()

    class Meta:
        model = Job
        fields = [
            "id",
            "title",
            "description",
            "status",
            "created_at",
            "client_first_name",
            "client_last_name",
            "category",
            "budget_min",
            "budget_max",
            "deadline",
            "bid_count",
            "client",
        ]

    def get_bid_count(self, obj):
        return obj.bids.count()

    def get_created_at(self, obj):
        return f"{timesince(obj.created_at)} ago"

    def get_client(self, obj):
        client = ClientProfile.objects.get(user=obj.client)

        return {
            "company_name": client.company_name,
            "completed_contracts": Contract.objects.filter(
                client=obj.client, status="completed"
            ).count(),
            "rating": client.rating_avg,
            "rating_count": client.rating_count,
            "jobs_posted": client.jobs_posted_count,
        }


class FeaturedJobSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name", default="General", read_only=True
    )
    deadline_display = serializers.SerializerMethodField()
    budget_display = serializers.SerializerMethodField()

    class Meta:
        model = Job
        fields = ["id", "title", "category_name", "budget_display", "deadline_display"]

    def get_deadline_display(self, obj):
        if not obj.deadline:
            return "Flexible"
        return format(obj.deadline, "j M Y")

    def get_budget_display(self, obj):
        if obj.budget_min == obj.budget_max:
            return f"₹{obj.budget_max:,.0f}"
        return f"₹{obj.budget_min:,.0f} - ₹{obj.budget_max:,.0f}"


class JobListSerializer(serializers.ModelSerializer):
    """Used by the public Browse Jobs page — one row per open job, with
    filter/sort-friendly display fields precomputed server-side."""

    category = serializers.CharField(
        source="category.name", default="General", read_only=True
    )
    client = serializers.SerializerMethodField()
    budget = serializers.SerializerMethodField()
    deadline = serializers.SerializerMethodField()
    proposals = serializers.IntegerField(source="active_bid_count", read_only=True)
    posted = serializers.SerializerMethodField()

    class Meta:
        model = Job
        fields = [
            "id",
            "title",
            "client",
            "budget",
            "budget_min",
            "budget_max",
            "category",
            "deadline",
            "proposals",
            "posted",
            "description",
        ]

    def get_client(self, obj):
        client_profile = getattr(obj.client, "client_profile", None)
        if client_profile and client_profile.company_name:
            return client_profile.company_name
        full_name = obj.client.get_full_name()
        return full_name if full_name else obj.client.email

    def get_budget(self, obj):
        if obj.budget_min == obj.budget_max:
            return f"₹{obj.budget_max:,.0f}"
        return f"₹{obj.budget_min:,.0f} - ₹{obj.budget_max:,.0f}"

    def get_deadline(self, obj):
        if not obj.deadline:
            return "Flexible"
        return format(obj.deadline, "j M Y")  # e.g. "5 Aug 2026"

    def get_posted(self, obj):
        return f"{timesince(obj.created_at)} ago"
