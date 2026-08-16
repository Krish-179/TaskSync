"""apps/payments/models.py — Escrow payments via Stripe Connect (manual capture)."""

import uuid
from django.db import models


class EscrowPayment(models.Model):
    class Status(models.TextChoices):
        REQUIRES_PAYMENT = "requires_payment", "Requires Payment"
        HELD = "held", "Held in Escrow"
        RELEASED = "released", "Released"
        REFUNDED = "refunded", "Refunded"
        FAILED = "failed", "Failed"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    contract = models.OneToOneField(
        "contracts.Contract", on_delete=models.CASCADE, related_name="escrow_payment"
    )
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    platform_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    stripe_payment_intent_id = models.CharField(max_length=64, blank=True, null=True)
    stripe_transfer_id = models.CharField(max_length=64, blank=True, null=True)
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.REQUIRES_PAYMENT
    )
    held_at = models.DateTimeField(null=True, blank=True)
    released_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "escrow_payments"

    def __str__(self):
        return f"Escrow<{self.contract.job.title}: {self.status}>"
