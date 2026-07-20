# SolBites

Home-chef marketplace connecting nearby home cooks with users who want affordable,
hygienic, home-cooked food — via on-demand ordering, self-pickup or delivery, and
subscription meal plans, backed by an AI demand-forecasting layer for chefs.

## Architecture note — Supabase pivot

The original TRD (see `docs/`) specced Java Spring Boot microservices + Kafka +
PostgreSQL/PostGIS. For MVP speed, the data layer has been rebuilt on **Supabase**
(Postgres + Auth + Row Level Security) instead, called directly from `apps/web` —
no separate backend service tier. This is a deliberate trade-off:

- **What you gain:** a real database, real authentication, and real security
  policies running today, without standing up and operating Kafka/EKS/multiple
  Spring Boot services for an MVP that doesn't need that scale yet.
- **What you give up (for now):** the clean service-boundary isolation the
  microservices design gave you, and PostGIS-grade geo queries (Supabase version
  uses a haversine SQL function over plain lat/lng columns instead — see
  `supabase/migrations/0004_nearby_chefs_function.sql`).
- **Path back:** the `services/chef-service` and `services/order-service` Java
  scaffolds from Stage 5 are still in this repo as a reference. If you outgrow
  Supabase, that design is still valid — you'd migrate the logic currently in
  `apps/web/lib/api/*.ts` and the Postgres functions in `supabase/migrations/`
  into those services.

## Layout

```
solbites/
├── apps/
│   ├── web/          # Next.js app — talks directly to Supabase (see apps/web/README.md)
│   ├── mobile/        # React Native (Users, Chefs, Riders) — UI shell only, not wired
│   └── admin/          # Internal admin/ops dashboard (Phase 2, not started)
│
├── supabase/
│   └── migrations/    # SQL migrations — run these against your Supabase project (see below)
│
├── services/                     # Java Spring Boot microservices — Stage 5 reference
│   ├── chef-service/            #   scaffold only; superseded by Supabase for MVP
│   ├── order-service/           #   scaffold only; superseded by Supabase for MVP
│   ├── subscription-service/
│   ├── payment-service/
│   ├── notification-service/
│   └── user-service/
│
├── ai-service/        # Python FastAPI — demand forecasting (Phase 3, not started)
├── infra/              # Docker/K8s/Terraform (not started)
├── libs/                # Shared type/DTO stubs
├── .github/workflows/    # CI/CD (not started)
└── docs/                  # PRD, TRD, architecture decisions
```

## Status

**Live and wired to real Supabase data:**
- Auth: email/password + Google OAuth sign-up/sign-in, session-backed `userStore`
- Chef discovery (`/discover`) with real geolocation-based search
- Chef profile + menu browsing
- Order creation (atomic, server-side price validation) + Stripe Checkout scaffold
- Order tracking (consumer) + order status management (chef)
- Chef onboarding → creates a real `chef_profiles` row
- Chef menu management → real `menu_items` CRUD
- Meal-plan subscriptions (the simple flow at `/subscriptions/new`)
- Consumer account page: real profile + payment history
- Row Level Security on every table (see `supabase/migrations/0002_rls_policies.sql`)

**Still example/mocked data — see `apps/web/README.md` for the full list:**
- The rich multi-step subscription wizard (`/subscriptions/configure/*`)
- Chef dashboard analytics + AI forecast console (Phase 3 by design)
- Live delivery map (needs the delivery/rider network, which is "Later" scope)

## Setup

See `apps/web/README.md` for full environment variable and migration setup —
that's where all the actual configuration lives.
