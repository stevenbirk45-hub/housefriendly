import { createClient } from '@supabase/supabase-js';
const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
export const supabase = createClient(url, anon);
export const PRICING = { privateSeller: 99, landlord: 49, agentSale: 149, agentRental: 49, agentUnlimited: 299 };
export type Listing = {
  id: string; title: string; address: string; city: string; postcode: string | null;
  listing_type: 'sale' | 'rent'; price: number; bedrooms: number; bathrooms: number;
  property_type: string; description: string | null; photos: string[];
  epc_rating: string; council_tax_band: string; council_tax_monthly: number;
  bills_estimate_monthly: number; broadband_mbps: number;
  pets_allowed: boolean; bills_included: boolean; garden: boolean; parking: boolean;
  car_park?: boolean; is_new_build?: boolean; is_auction?: boolean; buying_scheme?: boolean;
  tenure?: string; build_year?: number; key_features?: string; land_size?: string; house_size?: string;
  county?: string; contact_preference?: string; contact_email?: string; contact_phone?: string; viewing_slots?: string[]; floorplan_url?: string; rights_of_way?: string; restrictions?: string; keeping_fees_monthly?: number;
  agent_name: string | null; agent_score: number; agent_avg_days: number; agent_pct_asking: number;
  price_history: { price: number; date: string; label: string }[];
  status: string; is_verified: boolean; is_private_seller: boolean; created_at: string;
};
export function trueMonthlyCost(l: Listing) {
  const keeping = l.keeping_fees_monthly || 0;
  if (l.listing_type === 'rent') return l.price + (l.bills_included ? 0 : l.bills_estimate_monthly) + l.council_tax_monthly + keeping;
  const mortgage = Math.round((l.price * 0.8 * 0.045) / 12);
  return mortgage + l.bills_estimate_monthly + l.council_tax_monthly + keeping;
}
export function formatPrice(n: number) { return '£' + n.toLocaleString('en-GB'); }
