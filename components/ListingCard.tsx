"use client";
import Link from 'next/link';
import { Listing, trueMonthlyCost, formatPrice } from '@/lib/supabase';
export default function ListingCard({ l, saved, onSave }: { l: Listing; saved: boolean; onSave: (id: string) => void }) {
  const emoji = l.property_type === 'Flat' ? '🏢' : l.bedrooms >= 4 ? '🏡' : '🏠';
  return (
    <div className="card">
      <Link href={`/property/${l.id}`}><div className="card-visual">{emoji}</div></Link>
      <div className="card-body">
        <div style={{display:'flex',justifyContent:'space-between'}}><span className="badge">{l.listing_type === 'rent' ? 'To Rent' : 'For Sale'} • {l.city}</span><button onClick={() => onSave(l.id)} style={{border:0,background:'none',fontSize:20}}>{saved ? '❤️' : '🤍'}</button></div>
        <div className="price">{formatPrice(l.price)}{l.listing_type === 'rent' ? ' /mo' : ''}</div>
        <div className="true">True cost: {formatPrice(trueMonthlyCost(l))}/mo incl. bills + council tax</div>
        <div style={{fontWeight:700}}>{l.title}</div>
        <div style={{color:'#5a6b7f',fontSize:14}}>{l.address} • {l.bedrooms} bed • {l.bathrooms} bath • {l.property_type}</div>
        <div style={{marginTop:8}}>{l.pets_allowed && <span className="tag">🐾 Pet friendly</span>}{l.bills_included && <span className="tag">💡 Bills included</span>}{l.is_verified && <span className="tag">✅ Verified</span>}{l.is_private_seller && <span className="tag">👋 Private seller</span>}</div>
        <div style={{fontSize:13,color:'#5a6b7f',marginTop:8}}>⭐ {l.agent_score} • {l.agent_name} • {l.agent_avg_days} days avg • {l.agent_pct_asking}% asking</div>
        <div style={{display:'flex',gap:8,marginTop:12}}><Link href={`/property/${l.id}`} className="btn" style={{flex:1,textAlign:'center'}}>View home</Link></div>
      </div>
    </div>
  );
}
