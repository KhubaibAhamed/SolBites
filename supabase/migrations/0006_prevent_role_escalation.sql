-- 0006_prevent_role_escalation.sql
-- The "Users can update their own profile" RLS policy (0002) lets someone
-- update their own `role` column — needed so chef-onboarding can flip a
-- CONSUMER into a CHEF client-side. Without a guardrail, that same policy
-- would let anyone set their own role to ADMIN. This trigger blocks that
-- specific transition while still allowing CONSUMER <-> CHEF.

create or replace function public.prevent_admin_self_escalation()
returns trigger
language plpgsql
as $$
begin
  if new.role = 'ADMIN' and old.role <> 'ADMIN' then
    raise exception 'Cannot self-assign the ADMIN role. Use the Supabase dashboard or a service_role script instead.';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_admin_self_escalation on public.users;
create trigger trg_prevent_admin_self_escalation
  before update of role on public.users
  for each row execute procedure public.prevent_admin_self_escalation();
