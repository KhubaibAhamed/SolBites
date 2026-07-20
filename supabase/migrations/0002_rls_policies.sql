-- 0002_rls_policies.sql
-- Row Level Security (RLS). Without this, your anon key can read/write
-- every row in every table — RLS is what actually enforces "a user can
-- only see their own orders", "a chef can only edit their own menu", etc.,
-- at the database level (so it holds even if someone bypasses your frontend).
--
-- Run this AFTER 0001_auth_link.sql.

-- ── users ─────────────────────────────────────────────────────────
alter table public.users enable row level security;

create policy "Users can view their own profile"
  on public.users for select
  using (auth_id = auth.uid());

create policy "Users can update their own profile"
  on public.users for update
  using (auth_id = auth.uid());

-- Chef profiles/menus reference user_id publicly, so anyone browsing
-- needs to resolve a chef's public name — allow reading just enough.
create policy "Anyone can view basic profile info of active chefs"
  on public.users for select
  using (
    exists (
      select 1 from public.chef_profiles
      where chef_profiles.user_id = users.user_id
      and chef_profiles.is_active = true
    )
  );

-- ── chef_profiles ────────────────────────────────────────────────
alter table public.chef_profiles enable row level security;

create policy "Anyone can view active chef profiles"
  on public.chef_profiles for select
  using (is_active = true);

create policy "Chefs can view their own profile even if inactive"
  on public.chef_profiles for select
  using (user_id = public.current_user_id());

create policy "Chefs can insert their own profile"
  on public.chef_profiles for insert
  with check (user_id = public.current_user_id());

create policy "Chefs can update their own profile"
  on public.chef_profiles for update
  using (user_id = public.current_user_id());

-- ── menu_items ───────────────────────────────────────────────────
alter table public.menu_items enable row level security;

create policy "Anyone can view active menu items"
  on public.menu_items for select
  using (is_active = true);

create policy "Chefs can manage their own menu items"
  on public.menu_items for all
  using (chef_id = public.current_chef_id())
  with check (chef_id = public.current_chef_id());

-- ── meal_plans ───────────────────────────────────────────────────
alter table public.meal_plans enable row level security;

create policy "Anyone can view active meal plans"
  on public.meal_plans for select
  using (is_active = true);

create policy "Chefs can manage their own meal plans"
  on public.meal_plans for all
  using (chef_id = public.current_chef_id())
  with check (chef_id = public.current_chef_id());

-- ── orders ───────────────────────────────────────────────────────
alter table public.orders enable row level security;

create policy "Consumers can view their own orders"
  on public.orders for select
  using (user_id = public.current_user_id());

create policy "Chefs can view orders placed with them"
  on public.orders for select
  using (chef_id = public.current_chef_id());

create policy "Consumers can create their own orders"
  on public.orders for insert
  with check (user_id = public.current_user_id());

create policy "Consumers can update their own orders (e.g. cancel)"
  on public.orders for update
  using (user_id = public.current_user_id());

create policy "Chefs can update status of orders placed with them"
  on public.orders for update
  using (chef_id = public.current_chef_id());

-- ── order_items ──────────────────────────────────────────────────
alter table public.order_items enable row level security;

create policy "Visible to the order's consumer or chef"
  on public.order_items for select
  using (
    exists (
      select 1 from public.orders
      where orders.order_id = order_items.order_id
      and (orders.user_id = public.current_user_id() or orders.chef_id = public.current_chef_id())
    )
  );

create policy "Consumers can add items to their own order"
  on public.order_items for insert
  with check (
    exists (
      select 1 from public.orders
      where orders.order_id = order_items.order_id
      and orders.user_id = public.current_user_id()
    )
  );

-- ── order_status_history ────────────────────────────────────────
alter table public.order_status_history enable row level security;

create policy "Visible to the order's consumer or chef"
  on public.order_status_history for select
  using (
    exists (
      select 1 from public.orders
      where orders.order_id = order_status_history.order_id
      and (orders.user_id = public.current_user_id() or orders.chef_id = public.current_chef_id())
    )
  );

create policy "Chefs can append status updates to their own orders"
  on public.order_status_history for insert
  with check (
    exists (
      select 1 from public.orders
      where orders.order_id = order_status_history.order_id
      and orders.chef_id = public.current_chef_id()
    )
  );

-- ── subscriptions ────────────────────────────────────────────────
alter table public.subscriptions enable row level security;

create policy "Consumers can view their own subscriptions"
  on public.subscriptions for select
  using (user_id = public.current_user_id());

create policy "Chefs can view subscriptions to their own plans"
  on public.subscriptions for select
  using (
    exists (
      select 1 from public.meal_plans
      where meal_plans.plan_id = subscriptions.plan_id
      and meal_plans.chef_id = public.current_chef_id()
    )
  );

create policy "Consumers can create their own subscriptions"
  on public.subscriptions for insert
  with check (user_id = public.current_user_id());

create policy "Consumers can update their own subscriptions (pause/cancel)"
  on public.subscriptions for update
  using (user_id = public.current_user_id());

-- ── payments ─────────────────────────────────────────────────────
-- Payments are sensitive: consumers can read their own, but writes only
-- happen server-side (Stripe webhook using the service_role key), never
-- directly from the browser.
alter table public.payments enable row level security;

create policy "Consumers can view their own payments"
  on public.payments for select
  using (user_id = public.current_user_id());

-- No insert/update/delete policy for authenticated/anon roles on purpose —
-- only the service_role key (which bypasses RLS) should write payment rows,
-- from app/api/webhooks/stripe/route.ts.

-- ── reviews_kudos ────────────────────────────────────────────────
alter table public.reviews_kudos enable row level security;

create policy "Anyone can read reviews"
  on public.reviews_kudos for select
  using (true);

create policy "Consumers can leave a review for their own completed order"
  on public.reviews_kudos for insert
  with check (
    user_id = public.current_user_id()
    and exists (
      select 1 from public.orders
      where orders.order_id = reviews_kudos.order_id
      and orders.user_id = public.current_user_id()
      and orders.status = 'COMPLETED'
    )
  );
