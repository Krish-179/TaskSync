FROM python:3.11.9-slim

# Prevents Python from writing .pyc files and buffers stdout/stderr
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# System deps needed for psycopg2 (Postgres) to build/run
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        build-essential \
        libpq-dev \
        libmagic1 \
        curl \
    && rm -rf /var/lib/apt/lists/*

# Install Python deps first (better layer caching — only reinstalls on requirements.txt change)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the app
COPY . .

# collectstatic runs at container startup (not build time) since it needs
# runtime env vars (SECRET_KEY, DB creds, etc.) that aren't available during
# the Docker build step. Railway containers are ephemeral, so this must run
# every boot to populate staticfiles/ in the same filesystem Daphne serves from.
# Railway injects $PORT at runtime.
CMD python manage.py collectstatic --noinput && daphne -b 0.0.0.0 -p $PORT tasksync_backend.asgi:application
