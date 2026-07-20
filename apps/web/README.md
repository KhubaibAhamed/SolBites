# apps/web (Next.js)

Consumer + chef web application, now wired to a real Supabase backend —
authentication, database, and Row Level Security are live, not mocked.

## Sitemap → route map

**Entry**
- Landing Page → `/`
- Sign In / Up → `/sign-in`, `/sign-up`
- Guest browsing → `/discover` (no login required)

**Consumer Portal**
- Dashboard → `/consumer/dashboard`
- Chef Profile → `/chefs/[chefId]`
- Subscription setup → `/subscriptions/new`
- Checkout → `/checkout`
- Order tracking → `/orders/[orderId]`, `/orders/[orderId]/track`
- Account & billing → `/consumer/account`

**Chef Portal**
- Onboarding → `/chef-onboarding`
- Dashboard hub → `/chef-dashboard`
- Menu manager → `/chef-dashboard/menu`
- Order queue + detail → `/chef-dashboard/orders`, `/chef-dashboard/orders/[orderId]`
- AI forecast console → `/chef-dashboard/forecast`
- Revenue analytics → `/chef-dashboard/analytics`

## What's real vs. what's still a stub

**Fully wired to Supabase:**
- **Auth** — email/password + Google OAuth via Supabase Auth (`lib/supabase/`,
  `middleware.ts`, `components/shared/AuthProvider.tsx`). Signing up creates a
  matching `public.users` profile row automatically (see migration 0001).
- **Chef discovery/profile/menu** — real queries against `chef_profiles`,
  `menu_items` (`lib/api/chefApi.ts`). Nearby-search uses real geolocation +
  a haversine SQL function (migration 0004).
- **Order creation** — atomic via a Postgres function that looks up real
  prices server-side, never trusting client-sent amounts (migration 0005).
- **Order tracking & chef status updates** — `orders` + `order_status_history`
  tables, polled every 10s.
- **Chef onboarding** — submitting Step 3 actually creates a `chef_profiles`
  row and flips the account's role to CHEF.
- **Chef menu management** — real create/list against `menu_items`.
- **Simple subscription flow** (`/subscriptions/new`) — real `meal_plans` /
  `subscriptions` rows.
- **Consumer account page** — real profile fields + real `payments` history.
- **Row Level Security** on every table (migration 0002) — a user can only
  read/write their own data; chefs can only manage their own menu/orders;
  payments are read-only from the client (writes only via the Stripe webhook
  using the service_role key).

**Intentionally still mocked / stubbed — not wired this pass:**
- **`/subscriptions/configure/*`** (the rich 5-step wizard with mock AI
  suggestions) — still uses `MOCK_CHEFS`, not real chef data. Reason: its
  chef IDs don't correspond to real `chef_profiles.chef_id` values in your
  database, and it builds a custom on-the-fly plan (meals/week, add-ons, a
  specific chef) that doesn't map cleanly onto the fixed `meal_plans` table
  shape. Wiring it needs either a schema addition (a "custom subscription"
  table) or reworking the wizard to select from a chef's real published
  plans. Flagging this rather than forcing a fragile mapping.
- **Chef dashboard stats, revenue analytics, AI forecast console** — still
  show illustrative numbers. The AI forecasting engine (`ai-service/`) does
  not exist yet, and per the original PRD it needs real order history before
  predictions are meaningful anyway — this isn't a shortcut, it's the
  designed sequencing.
- **Live delivery map** (`/orders/[orderId]/track`) — animated placeholder;
  there's no real delivery/rider network to connect to yet ("Later" scope
  in the Stage 2 PRD).
- **Stripe payments** — real Checkout Session creation code exists and runs,
  but with placeholder keys it returns a clear "not configured" response
  instead of charging anything. The order itself still gets created either
  way, so the rest of the flow (tracking, chef fulfillment) is demoable
  without a real Stripe account.
- **Photos** — your schema has no `photo_url` column on `chef_profiles` yet,
  so chef cards show a generated placeholder avatar. Add a column (or a
  Supabase Storage bucket + naming convention) when you're ready for real
  photos.
- **Apple sign-in** — button is visibly disabled; needs an Apple Developer
  account + Services ID that hasn't been set up.

## Known security note worth reading

The RLS policy that lets a user update their own `role` (needed so chef
onboarding can self-elevate CONSUMER → CHEF) is guarded by a trigger
(migration 0006) that blocks anyone from setting their own role to ADMIN.
If you add more privileged roles later, extend that trigger rather than
loosening the policy.

## Delivery fee gap

The original Java `order-service` design computed delivery fees from real
chef-to-user distance. That distance calculation hasn't been ported to this
Supabase-backed checkout yet — `PaymentMethodSelector.tsx` currently uses a
flat ₹49 placeholder for delivery orders. Porting the haversine logic
already used in chef search (migration 0004) into a delivery-fee function
would close this gap.

---

## Setup — do this to make it actually run

### 1. Install the new dependencies

```bash
cd apps/web
npm install
```

This adds `@supabase/supabase-js`, `@supabase/ssr`, and `stripe` to what was
already there.

### 2. Run the database migrations

In your Supabase project dashboard → **SQL Editor**, run the files in
`supabase/migrations/` **in order** (0001 through 0006). Each file has a
comment explaining what it does. If you'd rather use the Supabase CLI:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

### 3. Fill in real environment variables

Open `apps/web/.env.local` (already created with placeholders) and replace:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Same page, "anon public" key |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page, "service_role" key — **keep this secret, server-only** |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` / `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys (once you create an account) |
| `STRIPE_WEBHOOK_SECRET` | `stripe listen` (CLI) or Dashboard → Webhooks, once you add an endpoint pointing at `/api/webhooks/stripe` |

Until the Stripe keys are real, checkout still works end-to-end — it just
skips the actual charge (see "What's real vs. stubbed" above).

### 4. Enable Google OAuth in Supabase

Supabase Dashboard → Authentication → Providers → Google. You'll need a
Google Cloud OAuth Client ID/Secret — Supabase's docs walk through this:
https://supabase.com/docs/guides/auth/social-login/auth-google

Add this redirect URL in your Google Cloud OAuth client config:
```
https://<your-project-ref>.supabase.co/auth/v1/callback
```

### 5. Run it

```bash
npm run dev
```

Sign up a test account, complete chef onboarding on a second account (or the
same one — the trigger allows CONSUMER → CHEF), add a menu item, and place an
order from the first account to confirm the whole loop works.
