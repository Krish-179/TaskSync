"""
ChatConsumer: one instance per open WebSocket connection.

URL: ws/chat/<contract_id>/?token=<jwt_access_token>

REVISED after seeing the real chat/views.py: message creation (text +
file attachments) already happens over REST via send_message(), which
handles multipart uploads through storage.py — a WebSocket receive() can't
do multipart file uploads anyway, so it was wrong for the consumer to try
to create messages at all.

This consumer's ONLY jobs now are:
  1. Authenticate + authorize the connection (JWT + contract participant check)
  2. Receive "typing" indicator events and relay them to the other participant
  3. Push newly-created messages to connected sockets in real time, when
     told to by chat/broadcast.py (called from the REST send_message view
     right after a message is saved — see broadcast.py for the other half)

CONFIRMED from real code (contracts referenced directly on Contract, not
via a nested profile):
  - Contract.client_id / Contract.freelancer_id — direct FK ids on Contract
  - Conversation.contract — OneToOneField(Contract)
"""

import json

from channels.db import database_sync_to_async
from channels.generic.websocket import AsyncWebsocketConsumer
from django.contrib.auth.models import AnonymousUser

from apps.contracts.models import Contract

class ChatConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        self.user = self.scope["user"]
        self.contract_id = self.scope["url_route"]["kwargs"]["contract_id"]
        self.group_name = f"chat_{self.contract_id}"

        if isinstance(self.user, AnonymousUser) or not self.user.is_authenticated:
            await self.close(code=4001)  # unauthenticated
            return

        is_participant = await self.is_contract_participant(self.contract_id, self.user)
        if not is_participant:
            await self.close(code=4003)  # forbidden
            return

        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, "group_name"):
            await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def receive(self, text_data):
        try:
            data = json.loads(text_data)
        except (TypeError, ValueError):
            await self.send(text_data=json.dumps({"error": "Invalid JSON."}))
            return

        message_type = data.get("type")

        if message_type == "typing":
            # Not persisted — just a live passthrough so the other side can
            # show "X is typing...". Frontend sends this on keystroke,
            # debounced, with is_typing: true/false.
            await self.channel_layer.group_send(
                self.group_name,
                {
                    "type": "typing_event",
                    "sender_id": str(self.user.id),
                    "is_typing": bool(data.get("is_typing", False)),
                },
            )
        else:
            # Sending actual messages/files happens over REST (send_message),
            # not here — see module docstring.
            await self.send(
                text_data=json.dumps(
                    {
                        "error": "Use the REST endpoint to send messages/files. "
                        "This socket only relays typing indicators and "
                        "receives broadcasted message events."
                    }
                )
            )

    # ---- group_send handlers: push data down to this client's socket ----

    async def chat_message_event(self, event):
        # 'event' is exactly the payload built in chat/broadcast.py —
        # forwarded to the browser as-is.
        await self.send(text_data=json.dumps(event))

    async def typing_event(self, event):
        await self.send(text_data=json.dumps(event))

    # ---------------------------- DB ACCESS ----------------------------

    @database_sync_to_async
    def is_contract_participant(self, contract_id, user):

        try:
            contract = Contract.objects.only("client_id", "freelancer_id").get(
                id=contract_id
            )
        except Contract.DoesNotExist:
            return False

        return user.id in (contract.client_id, contract.freelancer_id)
