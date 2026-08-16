from django.urls import path
from .views import (
    list_messages,
    send_message,
    download_attachment,
    ConversationsListView,
    MarkMessagesReadView,
)

app_name = "chat"

urlpatterns = [
    path("messages/<int:conversation_id>/", list_messages, name="list_messages"),
    path("messages/<int:conversation_id>/send/", send_message, name="send_message"),
    path(
        "attachments/<uuid:attachment_id>/download/",
        download_attachment,
        name="download_attachment",
    ),
    path("conversations/", ConversationsListView.as_view(), name="list_conversations"),
    path(
        "messages/<int:conversation_id>/mark-read/",
        MarkMessagesReadView.as_view(),
        name="mark_messages_read",
    ),
]
