from apps.users.serializers import BidFreelancerSerializer
from rest_framework import serializers
from .models import Bid
from django.utils import timezone
from django.utils.timesince import timesince
from apps.contracts.models import Contract


class ClientJobBidSerializer(serializers.ModelSerializer):
    freelancer = BidFreelancerSerializer(read_only=True)
    days_left = serializers.SerializerMethodField()

    class Meta:
        model = Bid
        fields = (
            "id",
            "price",
            "status",
            "days_left",
            "pitch",
            "freelancer",
        )

    def get_days_left(self, obj):
        return (obj.delivery_date - timezone.localdate()).days


class PlaceBidSerializer(serializers.Serializer):
    price = serializers.DecimalField(max_digits=12, decimal_places=2)
    delivery_date = serializers.DateField()
    proposal = serializers.CharField(max_length=5000)


class FreelancerBidListSerializer(serializers.ModelSerializer):
    title = serializers.CharField(source="job.title", read_only=True)
    job_id = serializers.UUIDField(source="job.id", read_only=True)
    client_name = serializers.SerializerMethodField()
    submitted_at = serializers.SerializerMethodField()
    delivery_remaining = serializers.SerializerMethodField()
    contract_id = serializers.SerializerMethodField()

    class Meta:
        model = Bid
        fields = [
            "id",
            "job_id",
            "title",
            "client_name",
            "price",
            "pitch",
            "delivery_date",
            "delivery_remaining",
            "submitted_at",
            "contract_id",
            "created_at",
            "status",
        ]

    def get_client_name(self, obj):
        client = obj.job.client
        return f"{client.first_name} {client.last_name}"

    def get_submitted_at(self, obj):
        value = timesince(obj.created_at, timezone.now()).split(",")[0]
        return f"{value} ago"

    def get_contract_id(self, obj):
        if obj.status != "accepted":
            return None

        return obj.contract.id if hasattr(obj, "contract") else None

    def get_delivery_remaining(self, obj):
        today = timezone.localdate()
        days = (obj.delivery_date - today).days

        if days < 0:
            return "Overdue"

        if days == 0:
            return "Today"

        if days == 1:
            return "1 day left"

        return f"{days} days left"


class WithdrawBidSerializer(serializers.Serializer):
    bid_id = serializers.UUIDField()


class FreelancerBidDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bid
        fields = [
            "price",
            "delivery_date",
            "pitch",
        ]
