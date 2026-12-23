import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: 'STRIPE_SECRET_KEY not set' }, { status: 500 });
  const { sessionId, listingId } = await req.json();
  if (!sessionId || !listingId) return NextResponse.json({ error: 'Missing session or listing' }, { status: 400 });

  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sessionId}`, {
    headers: { Authorization: `Bearer ${secret}` },
  });
  const session = await res.json();
  if (!res.ok) return NextResponse.json({ error: session?.error?.message || 'Stripe verify failed' }, { status: 500 });
  if (session.payment_status !== 'paid') return NextResponse.json({ error: 'Payment not completed' }, { status: 402 });
  if (session.metadata?.listing_id !== String(listingId)) return NextResponse.json({ error: 'Listing does not match payment' }, { status: 400 });
  if (![9900, 4900].includes(session.amount_total)) return NextResponse.json({ error: 'Wrong amount paid' }, { status: 400 });

  const supaUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supaKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const upd = await fetch(`${supaUrl}/rest/v1/listings?id=eq.${listingId}`, {
    method: 'PATCH',
    headers: { apikey: supaKey, Authorization: `Bearer ${supaKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ status: 'live' }),
  });
  if (!upd.ok) return NextResponse.json({ error: 'Paid, but could not set listing live. Contact HouseFriendly.' }, { status: 500 });
  return NextResponse.json({ ok: true, amount: session.amount_total });
}
