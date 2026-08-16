"""
apps/chat/views.py — Messages + attachment upload/download.

Security notes:
- Every endpoint checks the requesting user is client OR freelancer on the
  contract behind the conversation. No conversation/message/attachment is
  ever returned to a user who isn't a participant.
- Uploads are validated in storage.py (size + real MIME sniffing) before
  ever reaching Supabase.
- Downloads never return a permanent URL — only a signed URL valid for a
  few minutes, generated fresh on each request.
"""

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404

from .broadcast import broadcast_new_message
from .models import Conversation, Message, Attachment
from .storage import upload_attachment, get_signed_url, AttachmentValidationError

from django.contrib.auth import get_user_model
from django.db.models import Q
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.contracts.models import Contract
from .models import Conversation


def _assert_participant(user, conversation: Conversation) -> bool:
    contract = conversation.contract
    return user.id in (contract.client_id, contract.freelancer_id)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def list_messages(request, conversation_id):
    conversation = get_object_or_404(Conversation, id=conversation_id)
    if not _assert_participant(request.user, conversation):
        return Response(
            {"detail": "Not a participant in this conversation."},
            status=status.HTTP_403_FORBIDDEN,
        )

    messages = conversation.messages.select_related("sender").prefetch_related(
        "attachments"
    )
    data = [
        {
            "id": str(m.id),
            "sender_id": str(m.sender_id),
            "text": m.text,
            "created_at": m.created_at,
            "is_read": m.is_read,
            "attachments": [
                {
                    "id": str(a.id),
                    "filename": a.original_filename,
                    "content_type": a.content_type,
                    "size_bytes": a.file_size_bytes,
                }
                for a in m.attachments.all()
            ],
        }
        for m in messages
    ]
    return Response(data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def send_message(request, conversation_id):
    conversation = get_object_or_404(Conversation, id=conversation_id)
    if not _assert_participant(request.user, conversation):
        return Response(
            {"detail": "Not a participant in this conversation."},
            status=status.HTTP_403_FORBIDDEN,
        )

    text = request.data.get("text", "").strip()
    files = request.FILES.getlist("files")

    if not text and not files:
        return Response(
            {"detail": "Message must have text or at least one file."}, status=400
        )

    message = Message.objects.create(
        conversation=conversation, sender=request.user, text=text
    )

    created_attachments = []
    for f in files:
        try:
            result = upload_attachment(f, conversation_id=conversation.id)
        except AttachmentValidationError as e:
            # Reject the whole request if any file fails validation, rather than
            # leaving a half-sent message with only some attachments.
            message.delete()
            return Response({"detail": str(e)}, status=400)

        attachment = Attachment.objects.create(message=message, **result)
        created_attachments.append(attachment)

    broadcast_new_message(message, created_attachments)

    return Response(
        {
            "id": str(message.id),
            "text": message.text,
            "created_at": message.created_at,
            "attachments": [
                {
                    "id": str(a.id),
                    "filename": a.original_filename,
                    "size_bytes": a.file_size_bytes,
                }
                for a in created_attachments
            ],
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def download_attachment(request, attachment_id):
    attachment = get_object_or_404(Attachment, id=attachment_id)
    conversation = attachment.message.conversation

    if not _assert_participant(request.user, conversation):
        return Response(
            {"detail": "Not a participant in this conversation."},
            status=status.HTTP_403_FORBIDDEN,
        )

    signed_url = get_signed_url(attachment.storage_path, expires_in_seconds=300)
    return Response({"url": signed_url, "expires_in_seconds": 300})


"""
Add this to apps/chat/views.py, alongside list_messages/send_message/
download_attachment. Rewritten as a class-based APIView to match your
payments app's style (ClientPaymentsView/FreelancerPaymentsView).

Uses Contract.client / Contract.freelancer directly, matching the pattern
confirmed working in your payments views (contract__client__first_name,
contract__freelancer__first_name) and already confirmed live in the
WebSocket participant check.
"""

User = get_user_model()


def _display_name(user):
    full_name = (
        (user.get_full_name() or "").strip() if hasattr(user, "get_full_name") else ""
    )
    return full_name or user.email


class ConversationsListView(APIView):
    """
    GET /api/chat/conversations/

    One row per contract the requesting user is party to (as client or
    freelancer), with the info the Messages page needs to render its
    conversation list without a separate call per contract.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        contracts = (
            Contract.objects.filter(Q(client=request.user) | Q(freelancer=request.user))
            .select_related("job", "client", "freelancer")
            .order_by("-id")
        )

        results = []
        for contract in contracts:
            conversation, _ = Conversation.objects.get_or_create(contract=contract)

            is_requester_client = contract.client_id == request.user.id
            other_user = contract.freelancer if is_requester_client else contract.client

            last_message = conversation.messages.order_by("-created_at").first()
            unread_count = (
                conversation.messages.filter(is_read=False)
                .exclude(sender=request.user)
                .count()
            )

            results.append(
                {
                    "conversation_id": conversation.id,
                    "contract_id": str(contract.id),
                    "job_title": getattr(contract.job, "title", ""),
                    "other_user": _display_name(other_user),
                    "last_message": last_message.text if last_message else "",
                    "last_message_at": (
                        last_message.created_at if last_message else None
                    ),
                    "unread_count": unread_count,
                    "contract_status": getattr(contract, "status", ""),
                }
            )

        return Response(results)


class MarkMessagesReadView(APIView):
    """
    POST /api/chat/messages/<conversation_id>/mark-read/

    Marks every unread message in this conversation NOT sent by the
    requesting user as read. Called when the user opens/views a
    conversation (and again whenever a new message arrives while they're
    still looking at it).
    """

    permission_classes = [IsAuthenticated]

    def post(self, request, conversation_id):
        conversation = get_object_or_404(Conversation, id=conversation_id)
        contract = conversation.contract

        if request.user.id not in (contract.client_id, contract.freelancer_id):
            return Response(
                {"detail": "Not a participant in this conversation."}, status=403
            )

        updated_count = (
            conversation.messages.filter(is_read=False)
            .exclude(sender=request.user)
            .update(is_read=True)
        )

        return Response({"marked_read": updated_count})
