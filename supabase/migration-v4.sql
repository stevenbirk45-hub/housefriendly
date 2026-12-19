-- HouseFriendly Migration v4 - County, postcode, photos, floorplan, UK-wide
alter table public.listings add column if not exists county text;
alter table public.listings add column if not exists floorplan_url text;
-- postcode already exists, photos already exists (text array)
update public.listings set county='Lancashire' where city='Preston' and county is null;
update public.listings set county='Merseyside' where city='Liverpool' and county is null;
update public.listings set county='Greater Manchester' where city='Manchester' and county is null;
-- PHOTO UPLOAD SETUP (do this in Supabase dashboard, not SQL):
-- Storage -> New bucket -> Name: listing-photos -> Public bucket: ON -> Create
-- Then Storage -> listing-photos -> Policies -> New policy -> Allow public uploads / inserts for anon, and public read.
-- If bucket is not set up, the site falls back to saving a small preview image directly.
