from functools import lru_cache
from django.conf import settings
from supabase import create_client, Client


@lru_cache(maxsize=1)
def get_supabase_client() -> Client:
    """
    Service-role Supabase client. Server-side only — never expose this
    key or client instance to the frontend. Bypasses RLS by design.
    """
    return create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_KEY)
