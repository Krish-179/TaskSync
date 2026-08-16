from rest_framework import serializers

from .models import EscrowPayment


class ClientPaymentSerializer(serializers.ModelSerializer):
    contractId = serializers.UUIDField(source="contract.id")
    jobTitle = serializers.CharField(source="contract.job.title")
    freelancerName = serializers.CharField(source="contract.freelancer.get_full_name")

    amount = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    createdAt = serializers.DateTimeField(source="created_at")
    heldAt = serializers.DateTimeField(source="held_at")
    releasedAt = serializers.DateTimeField(source="released_at")

    class Meta:
        model = EscrowPayment
        fields = (
            "id",
            "contractId",
            "jobTitle",
            "freelancerName",
            "amount",
            "status",
            "createdAt",
            "heldAt",
            "releasedAt",
        )


class FreelancerPaymentSerializer(serializers.ModelSerializer):
    contract_id = serializers.UUIDField(source="contract.id")
    title = serializers.CharField(source="contract.job.title")
    client_name = serializers.SerializerMethodField()
    amount = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
    )
    released_at = serializers.SerializerMethodField()
    transaction_id = serializers.SerializerMethodField()

    class Meta:
        model = EscrowPayment
        fields = [
            "id",
            "contract_id",
            "title",
            "client_name",
            "amount",
            "released_at",
            "transaction_id",
            "status",
        ]

    def get_client_name(self, obj):
        return f"{obj.contract.client.first_name} {obj.contract.client.last_name}"

    def get_released_at(self, obj):
        if obj.status == EscrowPayment.Status.RELEASED:
            return obj.created_at.strftime("%d %b %Y")

        return "Processing"

    def get_transaction_id(self, obj):
        if obj.stripe_payment_intent_id:
            return obj.stripe_payment_intent_id[-8:]
        return "-"
