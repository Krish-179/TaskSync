"""
Bridges the REST send path to the WebSocket broadcast path.

Your existing send_message() view (chat/views.py) already creates the
Message + Attachment rows correctly over REST — this file does NOT change
that. It just adds one function call at the end of send_message() so that
whoever's already connected via WebSocket sees the message arrive instantly,
instead of only picking it up on their next poll/refresh.

async_to_sync is required because Django views run synchronously, but the
channel layer's group_send is an async method.
"""

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer


def broadcast_new_message(message, attachments=None):
    """
    Call this right after Message.objects.create(...) succeeds in
    send_message(). Pushes the new message to every socket connected to
    this contract's chat group.

    `message` — the Message instance just created (needs .conversation,
                .sender_id, .text, .created_at, .is_read)
    `attachments` — iterable of Attachment instances just created for this
                    message (or None/empty for a text-only message)
    """
    channel_layer = get_channel_layer()
    contract_id = message.conversation.contract_id

    payload = {
        "type": "chat_message_event",  # matches the consumer's handler name
        "id": str(message.id),
        "sender_id": str(message.sender_id),
        "text": message.text,
        "created_at": message.created_at.isoformat(),
        "is_read": message.is_read,
        "attachments": [
            {
                "id": str(a.id),
                "filename": a.original_filename,
                "content_type": a.content_type,
            }
            for a in (attachments or [])
        ],
    }

    async_to_sync(channel_layer.group_send)(f"chat_{contract_id}", payload)
