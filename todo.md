# TaskSync — Project TODO

> Freelancing marketplace. Clients post jobs → freelancers bid using credits
> (1 free signup bonus, then paid) → client accepts a bid → contract + chat
> (with file sharing) → escrow payment via Stripe Connect → release on delivery.
>
> **Timeline:** 4 weeks. **Theme:** "Bone & Ink" (see color palette doc).
> **Stack:** Django (backend/API) + React (frontend).

---

## Decisions locked in

- [x] Credits: one-time signup bonus only, always paid after that
- [x] Escrow: Stripe Connect (Express accounts) + manual-capture PaymentIntents
- [x] Scope v1: one job → one accepted bid → one contract (no milestones yet)
- [x] DB schema drafted (see `models.py`)
- [x] Database: Supabase Postgres (direct connection via Django ORM, not REST API)
- [x] File storage: Supabase Storage, private bucket, backend-mediated uploads
      (frontend never touches Supabase directly — Django validates + uploads
      using the service_role key, which never reaches the browser)

---

## Phase 1 — Database Schema & Project Scaffold ✅

- [x] User, FreelancerProfile, ClientProfile
- [x] CreditWallet, CreditTransaction
- [x] Category, Job, Bid
- [x] Contract, Conversation, Message, Attachment
- [x] EscrowPayment
- [x] Review
- [x] Project structure: TaskSync/frontend + TaskSync/backend, Django apps split
- [x] Connected to Supabase Postgres (direct connection, not REST)
- [x] Chat file attachments wired to Supabase Storage (private bucket,
      backend-validated uploads, signed-URL downloads)
- [x] Run initial migrations against Supabase
- [x] Create the `chat-attachments` bucket in Supabase dashboard (PRIVATE — do not
      make it public) and confirm `.env` values

## Phase 2 — React Frontend ✅

- [x] Set up Vite + React project, Tailwind config with Bone & Ink palette
- [x] Landing page
- [x] Auth pages (signup/login, role selection client/freelancer)
- [x] Client dashboard: post job, view bids, accept bid
- [x] Freelancer dashboard: browse jobs, place bid, credit balance/purchase
- [x] Job detail page
- [x] Contract workspace: chat + file upload + delivery/accept buttons
- [x] Stripe payment UI (Checkout/Elements for funding escrow)
- [x] Reviews UI
- [x] Buy Credits
- [x] Creative/non-templated visual design pass (no generic AI look)

## Phase 3 — Django Backend ✅

- [x] Project setup, settings (dev/prod split), env vars
- [x] Auth (JWT) + role permissions
- [x] REST API: users/profiles
- [x] REST API: jobs (CRUD, filtering by category/status)
- [x] REST API: bids (create, accept, reject, credit deduction logic)
- [x] Signal/service: auto-create Contract + Conversation on bid acceptance
- [x] Chat API (REST + WebSocket via Django Channels for real-time)
- [x] File upload handling for attachments
- [ ] Stripe integration:
  - [ ] Connect onboarding for freelancers
  - [ ] PaymentIntent (manual capture) creation when contract starts
  - [ ] Capture + Transfer on delivery acceptance
  - [ ] Webhook handling (payment_intent.succeeded, etc.)
- [x] Reviews API
- [x] Admin panel basics

## Phase 4 — Polish / Launch

- [x] Notifications (email or in-app) for bids/messages/payments
- [ ] Testing (critical paths: bid → accept → pay → release)
- [ ] Deployment (backend + frontend + DB + Stripe webhook endpoint)

---

## How to resume from another account/session

Paste this whole file back to Claude and say:

> "This is my TaskSync project. I'm currently on Phase X. Continue from [specific task]."

Also re-share the color palette doc if starting a fresh conversation, since
memory doesn't carry custom files across separate chats.

## Open questions / things to revisit later

- Multi-milestone jobs (deferred post-v1)
- Dispute resolution flow (currently just a `disputed` status, no process yet)
- Platform fee % (not yet decided — needed before Stripe fee logic)

## Color palette

- For color palette of this project for now I'm going with this,
- "Bone & Ink"
- Primary: #14171A (ink black)
- Secondary: #6E7378 (smoke grey)
- Accent: #B5754A (warm copper)
- Background: #F6F4F0 (bone white)
- Surface: #FFFFFF (border #E9E5DD)
- Text primary: #15171A
- Text secondary: #8B877F
- Success: #506E5A
- Error: #8E4334

## PENDING

- changing hex to tailwind colors