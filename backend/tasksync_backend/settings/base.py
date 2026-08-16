"""
Django settings for TaskSync backend.
Split dev/prod via environment variables (python-decouple) — never hardcode secrets.
"""

from pathlib import Path
from datetime import timedelta
from decouple import config, Csv

BASE_DIR = Path(__file__).resolve().parent.parent

# ──────────────────────────────────────────────────────────────────
# Core / Security
# ──────────────────────────────────────────────────────────────────

SECRET_KEY = config("DJANGO_SECRET_KEY", default="dev-only-insecure-key-change-me")
DEBUG = config("DEBUG", default=True, cast=bool)
ALLOWED_HOSTS = config("ALLOWED_HOSTS", default="localhost,127.0.0.1", cast=Csv())

# ──────────────────────────────────────────────────────────────────
# Applications
# ──────────────────────────────────────────────────────────────────

INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "daphne",  # should be before static files idk why
    "django.contrib.staticfiles",
    # Third-party
    "rest_framework",
    "rest_framework_simplejwt",
    "corsheaders",
    "channels",
    # Local apps
    "apps.users",
    "apps.jobs",
    "apps.bids",
    "apps.contracts",
    "apps.chat",
    "apps.payments",
    "apps.reviews",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "tasksync_backend.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "tasksync_backend.wsgi.application"
ASGI_APPLICATION = "tasksync_backend.asgi.application"


CHANNEL_LAYERS = {
    "default": {
        "BACKEND": "channels_redis.pubsub.RedisPubSubChannelLayer",
        "CONFIG": {
            "hosts": [
                {
                    "address": config("REDIS_URL"),  # your rediss://... Upstash URL
                    "ssl_cert_reqs": None,  # Upstash's cert chain isn't always
                    # recognized by default verification;
                    # this matches the documented config
                    # for Heroku/other managed TLS Redis
                },
            ],
        },
    },
}

# ──────────────────────────────────────────────────────────────────
# Database (Supabase Postgres)
# ──────────────────────────────────────────────────────────────────
# Use the "Session" pooler connection string from Supabase for migrations/long-lived
# connections, or "Transaction" pooler (port 6543) if deploying with many short-lived
# connections (e.g. serverless). Both work fine with Django; session mode is simpler
# to start with.

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": config("DB_NAME", default="postgres"),
        "USER": config("DB_USER", default="postgres"),
        "PASSWORD": config("DB_PASSWORD"),  # no default — must be set in .env
        "HOST": config("DB_HOST"),  # e.g. db.xxxxxxxx.supabase.co or pooler host
        "PORT": config("DB_PORT", default="5432"),
        "OPTIONS": {
            "sslmode": "require",  # Supabase requires SSL — never disable this
        },
        "CONN_MAX_AGE": 60,
    }
}

# ──────────────────────────────────────────────────────────────────
# Auth
# ──────────────────────────────────────────────────────────────────

AUTH_USER_MODEL = "users.User"

AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"
    },
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_PERMISSION_CLASSES": ("rest_framework.permissions.IsAuthenticated",),
}

SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=30),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=7),
    "ROTATE_REFRESH_TOKENS": True,
}

# ──────────────────────────────────────────────────────────────────
# CORS (React dev server)
# ──────────────────────────────────────────────────────────────────

CORS_ALLOWED_ORIGINS = config(
    "CORS_ALLOWED_ORIGINS", default="http://localhost:5173", cast=Csv()
)
CORS_ALLOW_CREDENTIALS = True

# ──────────────────────────────────────────────────────────────────
# Supabase Storage (chat file attachments)
# ──────────────────────────────────────────────────────────────────
# SUPABASE_SERVICE_KEY is the *service_role* key — it bypasses Row Level Security
# and must NEVER be sent to the frontend or committed to source control.
# Only the Django backend uses it, server-side, to upload/sign files.

SUPABASE_URL = config("SUPABASE_URL", default="")
SUPABASE_SERVICE_KEY = config("SUPABASE_SERVICE_KEY", default="")
SUPABASE_STORAGE_BUCKET = config("SUPABASE_STORAGE_BUCKET", default="attachments")

# Hard caps enforced server-side before any upload — see apps/chat/storage.py
MAX_ATTACHMENT_SIZE_MB = config("MAX_ATTACHMENT_SIZE_MB", default=15, cast=int)
ALLOWED_ATTACHMENT_MIME_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/plain",
    "application/zip",
]

# Django itself must also be told about the size limit, or a request bigger than
# our intended cap gets fully buffered/read before storage.py ever gets a chance
# to reject it. Give a little headroom over MAX_ATTACHMENT_SIZE_MB for multipart
# overhead + multiple files in one message.
DATA_UPLOAD_MAX_MEMORY_SIZE = (MAX_ATTACHMENT_SIZE_MB + 5) * 1024 * 1024
FILE_UPLOAD_MAX_MEMORY_SIZE = (MAX_ATTACHMENT_SIZE_MB + 5) * 1024 * 1024

# ──────────────────────────────────────────────────────────────────
# Stripe
# ──────────────────────────────────────────────────────────────────

STRIPE_SECRET_KEY = config("STRIPE_SECRET_KEY", default="")
STRIPE_PUBLISHABLE_KEY = config("STRIPE_PUBLISHABLE_KEY", default="")
STRIPE_WEBHOOK_SECRET = config("STRIPE_WEBHOOK_SECRET", default="")
PLATFORM_FEE_PERCENT = config("PLATFORM_FEE_PERCENT", default=10, cast=int)

# ──────────────────────────────────────────────────────────────────
# I18N / Static / Media
# ──────────────────────────────────────────────────────────────────

LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"

EMAIL_HOST = "smtp.gmail.com"
EMAIL_PORT = 587
EMAIL_USE_TLS = True

EMAIL_HOST_USER = "panchalkrish179@gmail.com"
EMAIL_HOST_PASSWORD = "cehz nnfl jcvd npxv"

DEFAULT_FROM_EMAIL = EMAIL_HOST_USER
