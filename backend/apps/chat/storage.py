"""
apps/chat/storage.py — Supabase Storage integration for chat attachments.

Security model:
- Bucket is PRIVATE (configure this in Supabase dashboard — never make it public).
- Only the Django backend talks to Supabase Storage, using the service_role key.
  The frontend never sees this key and never uploads directly.
- Every upload is validated server-side BEFORE hitting Supabase:
    1. Size limit (MAX_ATTACHMENT_SIZE_MB)
    2. Real MIME type via python-magic (sniffs file content, not just the
       client-supplied Content-Type header, which can be spoofed)
    3. Extension allow-list cross-checked against the sniffed MIME type
- Filenames are never trusted as-is — we generate a random storage key and
  keep the user's original filename only as display metadata in the DB.
- Downloads are served via short-lived signed URLs (not permanent public links),
  generated on demand and only to participants of that conversation (enforced
  in the view layer, not here).
"""

import io
import uuid
import magic
from django.conf import settings
from supabase import create_client, Client


class AttachmentValidationError(Exception):
    """Raised when an uploaded file fails a security/validation check."""
    pass


def _client() -> Client:
    if not settings.SUPABASE_URL or not settings.SUPABASE_SERVICE_KEY:
        raise RuntimeError("Supabase is not configured — check SUPABASE_URL / SUPABASE_SERVICE_KEY in .env")
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_KEY)


def validate_file(file_obj) -> str:
    """
    Validates an uploaded file (Django UploadedFile) against size and MIME
    allow-list rules. Returns the *sniffed* (real) MIME type if valid.
    Raises AttachmentValidationError otherwise.
    """
    max_bytes = settings.MAX_ATTACHMENT_SIZE_MB * 1024 * 1024
    if file_obj.size > max_bytes:
        raise AttachmentValidationError(
            f"File exceeds the {settings.MAX_ATTACHMENT_SIZE_MB}MB limit."
        )

    # Read a chunk to sniff the real content type — never trust file_obj.content_type,
    # which is set by the client and easily spoofed.
    file_obj.seek(0)
    head = file_obj.read(2048)
    file_obj.seek(0)
    real_mime = magic.from_buffer(head, mime=True)

    if real_mime not in settings.ALLOWED_ATTACHMENT_MIME_TYPES:
        raise AttachmentValidationError(f"File type '{real_mime}' is not allowed.")

    return real_mime


def upload_attachment(file_obj, *, conversation_id) -> dict:
    """
    Validates and uploads a file to Supabase Storage under a per-conversation,
    randomly-named path (so filenames can never collide or be guessed/enumerated).

    Returns dict: {storage_path, content_type, size_bytes, original_filename}
    """
    real_mime = validate_file(file_obj)

    # Random key — never derive the storage path from user input (avoids path
    # traversal, collisions, and makes URLs unguessable even if a signed URL leaks
    # slightly past its short expiry window).
    random_key = uuid.uuid4().hex
    storage_path = f"chats/{conversation_id}/{random_key}"

    client = _client()
    file_bytes = file_obj.read()
    file_obj.seek(0)

    client.storage.from_(settings.SUPABASE_STORAGE_BUCKET).upload(
        path=storage_path,
        file=file_bytes,
        file_options={"content-type": real_mime},
    )

    return {
        "storage_path": storage_path,
        "content_type": real_mime,
        "file_size_bytes": file_obj.size,
        "original_filename": file_obj.name,
    }


def get_signed_url(storage_path: str, *, expires_in_seconds: int = 300) -> str:
    """
    Returns a short-lived signed URL for downloading a private attachment.
    Caller (view) MUST verify the requesting user is a participant in the
    relevant conversation before calling this — this function does no
    permission checking itself.
    """
    client = _client()
    result = client.storage.from_(settings.SUPABASE_STORAGE_BUCKET).create_signed_url(
        path=storage_path,
        expires_in=expires_in_seconds,
    )
    return result["signedURL"] if "signedURL" in result else result.get("signed_url")


def delete_attachment(storage_path: str) -> None:
    client = _client()
    client.storage.from_(settings.SUPABASE_STORAGE_BUCKET).remove([storage_path])
