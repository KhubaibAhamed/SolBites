-- 0004_nearby_chefs_function.sql
-- Your `users` table stores latitude/longitude as plain numeric columns
-- (not PostGIS geography), so we can't use ST_DWithin like the original
-- Java chef-service design. This function does the equivalent with the
-- haversine formula — good enough for MVP scale; if you outgrow it,
-- migrating to PostGIS + geography columns later is a drop-in replacement
-- for just this function, nothing else has to change.

create or replace function public.nearby_chefs(
  search_lat numeric,
  search_lng numeric,
  radius_km numeric default 10
)
returns table (
  chef_id integer,
  user_id integer,
  kitchen_name character varying,
  description text,
  cuisine_type character varying,
  rating numeric,
  distance_km numeric
)
language sql
stable
security definer set search_path = public
as $$
  select
    cp.chef_id,
    cp.user_id,
    cp.kitchen_name,
    cp.description,
    cp.cuisine_type,
    cp.rating,
    (
      6371 * acos(
        cos(radians(search_lat)) * cos(radians(u.latitude)) *
        cos(radians(u.longitude) - radians(search_lng)) +
        sin(radians(search_lat)) * sin(radians(u.latitude))
      )
    ) as distance_km
  from public.chef_profiles cp
  join public.users u on u.user_id = cp.user_id
  where cp.is_active = true
    and u.latitude is not null
    and u.longitude is not null
    and (
      6371 * acos(
        cos(radians(search_lat)) * cos(radians(u.latitude)) *
        cos(radians(u.longitude) - radians(search_lng)) +
        sin(radians(search_lat)) * sin(radians(u.latitude))
      )
    ) <= radius_km
  order by distance_km asc;
$$;
