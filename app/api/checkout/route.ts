import { NextRequest, NextResponse } from 'next/server';

const PRICES: Record<string, string> = {
  sale: 'price_1Upth3R5uUlYwd0FkAO47jAS', // Seller Listing £99
  rent: 'price_1UptjPR5uUlYwd0FemKiQmGh', // Landlord Listing £49
};

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: 'STRIPE_SECRET_KEY not set in Vercel' }, { status: 500 });
  const { type, listingId, email } = await req.json();
  const price = PRICES[type];
  if (!price) return NextResponse.json({ error: 'Unknown listing type' }, { status: 400 });
  const origin = req.nextUrl.origin;
  const body = new URLSearchParams();
  body.set('mode', 'payment');
  body.set('line_items[0][price]', price);
  body.set('line_items[0][quantity]', '1');
  body.set('success_url', `${origin}/list-your-home?paid=1&listing_id=${listingId}&session_id={CHECKOUT_SESSION_ID}`);
  body.set('cancel_url', `${origin}/list-your-home?cancelled=1&listing_id=${listingId}`);
  body.set('metadata[listing_id]', String(listingId || ''));
  body.set('metadata[type]', String(type));
  if (email) body.set('customer_email', email);
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const data = await res.json();
  if (!res.ok) return NextResponse.json({ error: data?.error?.message || 'Stripe error' }, { status: 500 });
  return NextResponse.json({ url: data.url });
}
