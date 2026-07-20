-- 0001_auth_link.sql
-- Links your existing `users` table to Supabase Auth instead of rolling
-- your own password storage. Supabase Auth keeps its own login table
-- (auth.users) with UUIDs and handles password hashing / OAuth itself;
-- your `users` table becomes a *profile* row for each authenticated person.
--
-- Run this in the Supabase SQL Editor (or via `supabase db push` if you're
-- using the CLI) against your existing database.

-- 1. Add the link to auth.users, remove the now-redundant password column.
alter table public.users
  add column if not exists auth_id uuid references auth.users(id) on delete cascade;

alter table public.users
  add constraint users_auth_id_unique unique (auth_id);

alter table public.users
  drop column if exists password_hash;

-- 2. Auto-create a `users` profile row whenever someone signs up via
--    Supabase Auth (email/password or Google) — so you never have to
--    manually keep the two tables in sync from the frontend.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (auth_id, name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'CONSUMER')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_auth_user();

-- 3. Helper used throughout the RLS policies (0002) to resolve "the
--    currently signed-in person's row in public.users" from their auth
--    session, without every policy re-writing the same subquery.
create or replace function public.current_user_id()
returns integer
language sql
security definer set search_path = public
stable
as $$
  select user_id from public.users where auth_id = auth.uid();
$$;

-- Convenience: current signed-in person's chef_id, if they are a chef.
create or replace function public.current_chef_id()
returns integer
language sql
security definer set search_path = public
stable
as $$
  select chef_id from public.chef_profiles where user_id = public.current_user_id();
$$;
