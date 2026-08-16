"""
WebSocket URL routes for the chat app.
Included from the project-level asgi.py.

Frontend connects to:
    wss://yourdomain.com/ws/chat/<contract_id>/?token=<jwt_access_token>
(ws:// instead of wss:// only in local dev over plain HTTP)
"""

from django.urls import re_path

from . import consumers

websocket_urlpatterns = [
    re_path(
        r"^ws/chat/(?P<contract_id>[0-9a-f-]+)/$",
        consumers.ChatConsumer.as_asgi(),
    ),
]