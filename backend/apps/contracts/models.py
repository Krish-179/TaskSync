"""apps/contracts/models.py — Contracts, created automatically on bid acceptance.
Chat (Conversation/Message/Attachment) lives in apps.chat — see that app's models.py.
"""

import uuid
from django.conf import settings
from django.db import models
from apps.chat.models import BaseAttachment


class Contract(models.Model):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        DELIVERED = "delivered", "Delivered"
        COMPLETED = "completed", "Completed"
        DISPUTED = "disputed", "Disputed"
        CANCELLED = "cancelled", "Cancelled"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    job = models.OneToOneField(
        "jobs.Job", on_delete=models.CASCADE, related_name="contract"
    )
    bid = models.OneToOneField(
        "bids.Bid", on_delete=models.CASCADE, related_name="contract"
    )
    client = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="contracts_as_client",
    )
    freelancer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="contracts_as_freelancer",
    )
    agreed_price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(
        max_length=12, choices=Status.choices, default=Status.ACTIVE
    )
    created_at = models.DateTimeField(auto_now_add=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "contracts"

    def __str__(self):
        return f"Contract<{self.job.title}>"


class Submission(models.Model):
    """
    A freelancer's delivery of work against a contract. A contract can have
    multiple submissions over time (e.g. a revision after client feedback) —
    `is_latest` marks which one is currently up for client review.
    """

    class Status(models.TextChoices):
        SUBMITTED = "submitted", "Submitted"
        APPROVED = "approved", "Approved"
        REVISION_REQUESTED = "revision_requested", "Revision Requested"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    contract = models.ForeignKey(
        Contract, on_delete=models.CASCADE, related_name="submissions"
    )
    note = models.TextField(
        blank=True, help_text="Freelancer's delivery note to the client"
    )
    revision_feedback = models.TextField(
        blank=True,
        help_text="Feedback provided by the client when requesting revisions",
    )
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.SUBMITTED
    )
    is_latest = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "submissions"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Submission<{self.contract.job.title} #{self.created_at:%Y-%m-%d}>"


class SubmissionFile(BaseAttachment):
    """A deliverable file attached to a submission (the actual delivered work)."""

    submission = models.ForeignKey(
        Submission, on_delete=models.CASCADE, related_name="files"
    )

    class Meta:
        db_table = "submission_files"
