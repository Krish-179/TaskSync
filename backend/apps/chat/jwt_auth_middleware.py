"""
Custom Channels middleware that authenticates WebSocket connections using
the same JWT tokens your REST API already issues (djangorestframework-simplejwt).

WHY THIS EXISTS:
Browsers can't attach an `Authorization` header to a native WebSocket handshake,
so the frontend sends the access token as a query param instead:

    wss://yourapp.com/ws/chat/<contract_id>/?token=<access_token>

This middleware pulls that token out, validates it exactly like DRF does on a
normal request, and attaches the resulting user to `scope["user"]`. If the
token is missing/invalid/expired, the user is set to AnonymousUser and the
consumer's connect() method is responsible for rejecting the connection.

ASSUMPTION: you're using djangorestframework-simplejwt for your existing JWT
auth. If you're using something else, the validation logic in
`get_user_from_token()` is the only part that needs to change.
"""

from urllib.parse import parse_qs

from channels.db import database_sync_to_async
from channels.middleware import BaseMiddleware
from django.contrib.auth.models import AnonymousUser
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError


@database_sync_to_async
def get_user_from_token(token: str):
    """
    Validates the JWT and returns the corresponding user, or AnonymousUser
    if the token is missing, expired, blacklisted, or otherwise invalid.
    """
    if not token:
        return AnonymousUser()

    try:
        jwt_auth = JWTAuthentication()
        validated_token = jwt_auth.get_validated_token(token)
        user = jwt_auth.get_user(validated_token)
        return user
    except (InvalidToken, TokenError, Exception):
        # Any failure (bad signature, expired, malformed, blacklisted, user
        # deleted) results in an anonymous connection, never a 500.
        return AnonymousUser()


class JWTAuthMiddleware(BaseMiddleware):
    """
    ASGI middleware. Wraps the inner application (your URLRouter) and
    injects scope["user"] before the connection reaches any consumer.
    """

    async def __call__(self, scope, receive, send):
        query_string = scope.get("query_string", b"").decode()
        query_params = parse_qs(query_string)
        token = query_params.get("token", [None])[0]

        scope["user"] = await get_user_from_token(token)

        return await super().__call__(scope, receive, send)


def JWTAuthMiddlewareStack(inner):
    """Convenience wrapper, mirrors Channels' own AuthMiddlewareStack helper."""
    return JWTAuthMiddleware(inner)
