-- HouseFriendly v2 Migration — RUN THIS IN SUPABASE SQL EDITOR
-- Adds new filter columns. Safe to run on v1 database, does not delete listings.

alter table public.listings add column if not exists tenure text default 'Freehold';
alter table public.listings add column if not exists is_new_build boolean default false;
alter table public.listings add column if not exists is_auction boolean default false;
alter table public.listings add column if not exists buying_scheme boolean default false;
alter table public.listings add column if not exists car_park boolean default false;

-- Normalise property_type values to your list
-- Existing values like 'Semi-Detached' already match. Keep as-is.

-- Add tenure examples for seed data (so filters show results)
update public.listings set tenure='Freehold' where listing_type='sale' and tenure is null;
update public.listings set tenure='Leasehold' where listing_type='rent' and tenure is null;
update public.listings set is_new_build=true where address ilike '%Fishergate%' or address ilike '%Jamaica%';
update public.listings set is_auction=true where address ilike '%Church Street%';
update public.listings set buying_scheme=true where address ilike '%Bold Street%';
update public.listings set car_park=true where parking=true;

create index if not exists idx_listings_property_type on public.listings(property_type);
create index if not exists idx_listings_tenure on public.listings(tenure);
create index if not exists idx_listings_bedrooms on public.listings(bedrooms);
