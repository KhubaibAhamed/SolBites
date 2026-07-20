-- 0003_foreign_keys.sql
-- Your schema export listed columns but not constraints. Foreign keys are
-- what let Supabase do embedded joins (e.g. "get a chef profile with its
-- owner's name in one query") and are also assumed by the RLS policies in
-- 0002. This migration adds them defensively — safe to run even if some
-- already exist.

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'chef_profiles_user_id_fkey') then
    alter table public.chef_profiles
      add constraint chef_profiles_user_id_fkey foreign key (user_id) references public.users(user_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'menu_items_chef_id_fkey') then
    alter table public.menu_items
      add constraint menu_items_chef_id_fkey foreign key (chef_id) references public.chef_profiles(chef_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'meal_plans_chef_id_fkey') then
    alter table public.meal_plans
      add constraint meal_plans_chef_id_fkey foreign key (chef_id) references public.chef_profiles(chef_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'orders_user_id_fkey') then
    alter table public.orders
      add constraint orders_user_id_fkey foreign key (user_id) references public.users(user_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'orders_chef_id_fkey') then
    alter table public.orders
      add constraint orders_chef_id_fkey foreign key (chef_id) references public.chef_profiles(chef_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'orders_subscription_id_fkey') then
    alter table public.orders
      add constraint orders_subscription_id_fkey foreign key (subscription_id) references public.subscriptions(subscription_id) on delete set null;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'order_items_order_id_fkey') then
    alter table public.order_items
      add constraint order_items_order_id_fkey foreign key (order_id) references public.orders(order_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'order_items_item_id_fkey') then
    alter table public.order_items
      add constraint order_items_item_id_fkey foreign key (item_id) references public.menu_items(item_id) on delete restrict;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'order_status_history_order_id_fkey') then
    alter table public.order_status_history
      add constraint order_status_history_order_id_fkey foreign key (order_id) references public.orders(order_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'subscriptions_user_id_fkey') then
    alter table public.subscriptions
      add constraint subscriptions_user_id_fkey foreign key (user_id) references public.users(user_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'subscriptions_plan_id_fkey') then
    alter table public.subscriptions
      add constraint subscriptions_plan_id_fkey foreign key (plan_id) references public.meal_plans(plan_id) on delete restrict;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'payments_user_id_fkey') then
    alter table public.payments
      add constraint payments_user_id_fkey foreign key (user_id) references public.users(user_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'payments_order_id_fkey') then
    alter table public.payments
      add constraint payments_order_id_fkey foreign key (order_id) references public.orders(order_id) on delete set null;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'payments_subscription_id_fkey') then
    alter table public.payments
      add constraint payments_subscription_id_fkey foreign key (subscription_id) references public.subscriptions(subscription_id) on delete set null;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'reviews_kudos_user_id_fkey') then
    alter table public.reviews_kudos
      add constraint reviews_kudos_user_id_fkey foreign key (user_id) references public.users(user_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'reviews_kudos_chef_id_fkey') then
    alter table public.reviews_kudos
      add constraint reviews_kudos_chef_id_fkey foreign key (chef_id) references public.chef_profiles(chef_id) on delete cascade;
  end if;

  if not exists (select 1 from pg_constraint where conname = 'reviews_kudos_order_id_fkey') then
    alter table public.reviews_kudos
      add constraint reviews_kudos_order_id_fkey foreign key (order_id) references public.orders(order_id) on delete set null;
  end if;
end $$;
