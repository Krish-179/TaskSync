"""apps/bids/models.py — Freelancer bids on jobs."""

import uuid
from django.conf import settings
from django.db import models
from django.core.validators import MinValueValidator


class Bid(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        ACCEPTED = "accepted", "Accepted"
        REJECTED = "rejected", "Rejected"
        WITHDRAWN = "withdrawn", "Withdrawn"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    job = models.ForeignKey("jobs.Job", on_delete=models.CASCADE, related_name="bids")
    freelancer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="bids_made"
    )
    price = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    delivery_date = models.DateField()
    pitch = models.TextField()
    status = models.CharField(max_length=12, choices=Status.choices, default=Status.PENDING)
    credits_spent = models.PositiveIntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "bids"
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(fields=["job", "freelancer"], name="one_bid_per_freelancer_per_job"),
        ]

    def __str__(self):
        return f"Bid<{self.freelancer.email} -> {self.job.title}>"
