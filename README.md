# TaskSync

Freelancing marketplace — clients post jobs, freelancers bid using credits,
accepted bids become contracts with chat + file sharing, payment held in
escrow via Stripe Connect and released on delivery.

## Structure

```
TaskSync/
├── frontend/        React (Vite) — UI
└── backend/         Django + DRF — API, DB, Stripe
```

## Frontend setup

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

## Supabase setup (do this before `migrate`)

1. Create a project at supabase.com
2. **Database**: Project Settings → Database → copy the connection string
   (use the _Session_ pooler for local dev). Fill `DB_HOST`, `DB_USER`,
   `DB_PASSWORD`, `DB_PORT` in `.env` from it.
3. **Storage**: Storage tab → New bucket → name it `chat-attachments` →
   **set it to Private** (do not toggle "Public bucket" on — this is
   important, since attachments are accessed only via short-lived signed
   URLs after a permission check).
4. **API keys**: Project Settings → API. Copy the **service_role** key into
   `SUPABASE_SERVICE_KEY` in `.env`.
   ⚠️ This key bypasses all Supabase security rules. It must stay server-side
   only — never put it in frontend code, never commit it, never log it.
5. Run migrations: `python manage.py migrate`

## Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

pip install -r requirements.txt

cp .env.example .env          # Windows: copy .env.example .env
# now open .env and fill in your real values:
#   SECRET_KEY, DEBUG, ALLOWED_HOSTS,
#   DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT,
#   UPSTASH_REDIS_URL,
#   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

python manage.py migrate      # apply migrations to your Supabase DB
python manage.py createsuperuser   # optional, for /admin access

python manage.py runserver    # http://localhost:8000
```

Requires a local PostgreSQL database matching the `.env` settings (or swap
`DATABASES` in `settings.py` for SQLite during early development if you
don't want to set up Postgres yet).

## Apps (backend/apps/)

| App       | Responsibility                                   |
| --------- | ------------------------------------------------ |
| users     | Auth, client/freelancer profiles, credit wallet  |
| jobs      | Job postings, categories                         |
| bids      | Freelancer bids on jobs                          |
| contracts | Contract created when a bid is accepted          |
| chat      | Conversation, messages, file attachments         |
| payments  | Escrow payments (Stripe Connect, manual capture) |
| reviews   | Post-contract ratings                            |

See `todo.md` (in your project files) for phase-by-phase progress tracking.
