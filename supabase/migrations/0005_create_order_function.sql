-- 0005_create_order_function.sql
-- Creates an order + its line items in a single transaction, and looks up
-- each item's real price server-side (never trusts a price sent from the
-- browser — the client only sends item_id + quantity). Also writes the
-- first order_status_history row so the tracker has something to show
-- immediately.

create or replace function public.create_order_with_items(
  p_chef_id integer,
  p_fulfillment_type text,
  p_delivery_fee numeric,
  p_items jsonb -- [{"item_id": 1, "quantity": 2}, ...]
)
returns integer
language plpgsql
security definer set search_path = public
as $$
declare
  v_user_id integer;
  v_order_id integer;
  v_subtotal numeric := 0;
  v_item record;
  v_price numeric;
begin
  v_user_id := public.current_user_id();
  if v_user_id is null then
    raise exception 'Not signed in';
  end if;

  -- Compute the real subtotal from menu_items, ignoring any price the
  -- client might have sent.
  select coalesce(sum(mi.price * (item->>'quantity')::integer), 0)
  into v_subtotal
  from jsonb_array_elements(p_items) as item
  join public.menu_items mi on mi.item_id = (item->>'item_id')::integer;

  insert into public.orders (
    user_id, chef_id, fulfillment_type, order_type,
    delivery_fee, total_amount, status
  ) values (
    v_user_id, p_chef_id, p_fulfillment_type, 'ONE_OFF',
    p_delivery_fee, v_subtotal + p_delivery_fee, 'PLACED'
  )
  returning order_id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items) as item loop
    select price into v_price from public.menu_items where item_id = (v_item.value->>'item_id')::integer;

    insert into public.order_items (order_id, item_id, quantity, price_at_order)
    values (v_order_id, (v_item.value->>'item_id')::integer, (v_item.value->>'quantity')::integer, v_price);
  end loop;

  insert into public.order_status_history (order_id, status, updated_by)
  values (v_order_id, 'PLACED', v_user_id);

  return v_order_id;
end;
$$;

grant execute on function public.create_order_with_items(integer, text, numeric, jsonb) to authenticated;
