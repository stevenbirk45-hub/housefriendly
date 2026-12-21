-- HouseFriendly Migration v5 - Seller contact preference + viewing slots + bookings
alter table public.listings add column if not exists contact_preference text default 'email';
alter table public.listings add column if not exists contact_email text;
alter table public.listings add column if not exists contact_phone text;
alter table public.listings add column if not exists viewing_slots text[] default '{}';

create table if not exists public.viewings (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings(id) on delete cascade,
  slot text not null,
  buyer_name text,
  buyer_email text,
  buyer_phone text,
  status text default 'booked',
  created_at timestamptz default now()
);
alter table public.viewings enable row level security;
drop policy if exists "anyone can book viewing" on public.viewings;
create policy "anyone can book viewing" on public.viewings for insert with check (true);
drop policy if exists "anyone can read viewings" on public.viewings;
create policy "anyone can read viewings" on public.viewings for select using (true);
