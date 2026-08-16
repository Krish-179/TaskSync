import os
from django.core.asgi import get_asgi_application

os.environ.setdefault(
    "DJANGO_SETTINGS_MODULE",
    os.environ.get("DJANGO_SETTINGS_MODULE", "tasksync_backend.settings.dev"),
)

# This MUST run before any apps.* import below — it populates Django's
# app registry, which app-level code (models, middleware importing models) needs.
django_asgi_app = get_asgi_application()

# Only import Channels/app-level code AFTER django_asgi_app is created
from channels.routing import ProtocolTypeRouter, URLRouter
from apps.chat.jwt_auth_middleware import JWTAuthMiddlewareStack
from apps.chat.routing import websocket_urlpatterns

application = ProtocolTypeRouter(
    {
        "http": django_asgi_app,
        "websocket": JWTAuthMiddlewareStack(URLRouter(websocket_urlpatterns)),
    }
)