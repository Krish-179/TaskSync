import mimetypes
import uuid

from django.conf import settings
from rest_framework.exceptions import ValidationError

from .supabase_client import get_supabase_client

# Default limits — override per call-site if a specific attachment type needs different rules
DEFAULT_MAX_SIZE_MB = 10
DEFAULT_ALLOWED_EXTENSIONS = {
    # images
    "jpg",
    "jpeg",
    "png",
    "webp",
    "gif",
    # documents
    "pdf",
    "doc",
    "docx",
    "xls",
    "xlsx",
    "ppt",
    "pptx",
    "txt",
    "csv",
    # archives
    "zip",
}


def upload_attachment(
    file,
    folder: str,
    max_size_mb: int = DEFAULT_MAX_SIZE_MB,
    allowed_extensions: set[str] | None = None,
):
    """
    Validates and uploads a Django UploadedFile to Supabase Storage.

    Args:
        file: Django UploadedFile (e.g. request.FILES['file'])
        folder: logical subfolder, e.g. "chat", "contracts", "portfolio"
        max_size_mb: per-call override, e.g. pass 25 for submission files
        allowed_extensions: per-call override, e.g. {"jpg", "png"} for portfolio images only

    Returns:
        dict with storage_path, original_filename, content_type, size
        — save these onto the BaseAttachment subclass instance.

    Raises:
        rest_framework.exceptions.ValidationError if the file fails size/type checks.
    """
    allowed = allowed_extensions or DEFAULT_ALLOWED_EXTENSIONS

    if "." not in file.name:
        raise ValidationError("File must have an extension.")

    ext = file.name.rsplit(".", 1)[-1].lower()
    if ext not in allowed:
        raise ValidationError(
            f"File type '.{ext}' is not allowed. Allowed types: {', '.join(sorted(allowed))}."
        )

    max_size_bytes = max_size_mb * 1024 * 1024
    if file.size > max_size_bytes:
        raise ValidationError(f"File exceeds the {max_size_mb}MB size limit.")

    client = get_supabase_client()
    bucket = settings.SUPABASE_STORAGE_BUCKET

    unique_name = f"{uuid.uuid4().hex}.{ext}"
    storage_path = f"{folder}/{unique_name}"

    content_type = (
        file.content_type
        or mimetypes.guess_type(file.name)[0]
        or "application/octet-stream"
    )
    file_bytes = file.read()

    client.storage.from_(bucket).upload(
        path=storage_path,
        file=file_bytes,
        file_options={"content-type": content_type, "upsert": "false"},
    )

    return {
        "storage_path": storage_path,
        "original_filename": file.name,
        "content_type": content_type,
        "size": len(file_bytes),
    }


def get_signed_url(storage_path: str, expires_in: int = 3600):
    """
    Generates a time-limited signed URL (default 1 hour) so the frontend
    can view/download a private-bucket file without holding the service_role key.
    """
    print(storage_path)
    client = get_supabase_client()
    bucket = settings.SUPABASE_STORAGE_BUCKET
    result = client.storage.from_(bucket).create_signed_url(storage_path, expires_in)
    return result["signedURL"]


def delete_attachment(storage_path: str):
    """Removes a file from storage. Call this from the model's delete/cleanup path."""
    client = get_supabase_client()
    bucket = settings.SUPABASE_STORAGE_BUCKET
    client.storage.from_(bucket).remove([storage_path])
