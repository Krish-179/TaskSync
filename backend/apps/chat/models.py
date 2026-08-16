"""apps/chat/models.py — Conversation, Message, Attachment (one conversation per contract).

BaseAttachment is a shared abstract model for "a file stored in Supabase Storage,
attached to something." Other apps (contracts, users) import it to build their
own file models (SubmissionFile, PortfolioFile) without duplicating these fields
or forcing every file in the system through the chat Message table.
"""

import uuid
from django.conf import settings
from django.db import models


class BaseAttachment(models.Model):
    """
    Abstract — defines the shared shape of "a file in Supabase Storage."
    Concrete subclasses each add their own specific FK (message, submission,
    portfolio_item, ...). This is intentionally NOT a GenericForeignKey:
    a real FK per context keeps queries simple and lets the DB enforce
    referential integrity, at the small cost of one extra model per context.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    storage_path = models.CharField(max_length=255, unique=True)
    original_filename = models.CharField(max_length=255)
    file_size_bytes = models.PositiveIntegerField()
    content_type = models.CharField(max_length=100)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        abstract = True

    def __str__(self):
        return self.original_filename


class Conversation(models.Model):
    contract = models.OneToOneField(
        "contracts.Contract", on_delete=models.CASCADE, related_name="conversation"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "conversations"

    def __str__(self):
        return f"Conversation<{self.contract.job.title}>"


class Message(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name="messages")
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="messages_sent"
    )
    text = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        db_table = "messages"
        ordering = ["created_at"]

    def __str__(self):
        return f"Message<{self.sender.email}: {self.text[:30]}>"


class Attachment(BaseAttachment):
    """A file attached to a chat message."""
    message = models.ForeignKey(Message, on_delete=models.CASCADE, related_name="attachments")

    class Meta:
        db_table = "attachments"
