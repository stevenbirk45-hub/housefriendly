# HouseFriendly.co.uk v2 — Full Filters, Map, Auth, Footer Pages, £49 Landlord

## What's new in v2 (your requests)
- Filters: Min Price - Max Price, Min Beds - Max Beds, Property Type (Detached, Semi-Detached, Terraced, Flat, Bungalow, Land, Park Home)
- Advanced: Min Bathroom - Max Bathroom, Min True Cost - Max True Cost, Tenure (Freehold, Leasehold, Share of Freehold)
- Must contain: Garden, Car Park, Newly Built, Buying Scheme, Auction
- Sort: Recently Added, Highest Price, Lowest Price, Oldest Listed
- Map view: List / Map toggle, pins for Preston/Liverpool/Manchester
- Top right: Sign In (Welcome, Name) + Sign Out + Saved ❤️
- Footer: How It Works / Fees, Terms, Contact, Why HouseFriendly, Privacy
- Pricing change: Landlord £49 (was £79). Private Seller £99. Agents £149 sale / £59 rental / £299 unlimited.

## How to upgrade from v1
1. Backup your .env.local (copy it somewhere safe)
2. Replace your whole housefriendly folder with this v2 folder
3. Paste your .env.local back into the new folder (same location: main folder, NOT in a subfolder)
4. In Supabase SQL Editor, run supabase/migration-v2.sql (adds new columns, safe, does not delete data)
5. npm install && npm run dev -> localhost:3000

## Quick start if fresh
npm install
cp .env.example .env.local (fill keys)
npm run dev
