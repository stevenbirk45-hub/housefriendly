-- HouseFriendly Migration v3 - Full listing options
-- Run in Supabase SQL Editor. Safe, does not delete data.
alter table public.listings add column if not exists build_year int;
alter table public.listings add column if not exists key_features text;
alter table public.listings add column if not exists land_size text;
alter table public.listings add column if not exists house_size text;
alter table public.listings add column if not exists rights_of_way text default 'None known';
alter table public.listings add column if not exists restrictions text;
alter table public.listings add column if not exists keeping_fees_monthly numeric default 0;
-- Existing columns used: property_type, tenure, garden, car_park, is_new_build, buying_scheme, is_auction, description, council_tax_band, council_tax_monthly, bills_estimate_monthly, epc_rating
