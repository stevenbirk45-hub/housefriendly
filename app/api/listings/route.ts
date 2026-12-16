import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const city = searchParams.get('city'); const type = searchParams.get('type'); const maxPrice = searchParams.get('maxPrice');
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  let q = supabase.from('listings').select('*').eq('status','live').order('created_at',{ascending:false});
  if (city) q = q.ilike('city', `%${city}%`);
  if (type && type !== 'all') q = q.eq('listing_type', type);
  if (maxPrice) q = q.lte('price', Number(maxPrice));
  const { data, error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
