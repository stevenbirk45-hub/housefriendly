"use client";
import Link from 'next/link';
import { Listing, trueMonthlyCost, formatPrice } from '@/lib/supabase';
export default function ListingCard({ l, saved, onSave }: { l: Listing; saved: boolean; onSave: (id: string) => void }) {
  const emoji = l.property_type === 'Flat' ? '🏢' : l.property_type === 'Land' ? '🌳' : l.property_type === 'Park Home' ? '🏕️' : '🏠';
  const monthly = (l.bills_estimate_monthly||0) + (l.council_tax_monthly||0) + (l.keeping_fees_monthly||0);
  return (<div className="card">
    <Link href={`/property/${l.id}`}>{l.photos && l.photos[0] ? <img src={l.photos[0]} style={{width:'100%',height:180,objectFit:'cover'}} /> : <div className="card-visual">{emoji}</div>}</Link>
    <div className="card-body">
      <div style={{display:'flex',justifyContent:'space-between'}}><span className="badge">{l.listing_type==='rent'?'To Rent':'For Sale'} • {l.city}</span><button onClick={()=>onSave(l.id)} style={{border:0,background:'none',fontSize:20}}>{saved?'❤️':'🤍'}</button></div>
      <div className="price">{formatPrice(l.price)}{l.listing_type==='rent'?' /mo':''}</div>
      <div className="true">True cost: {formatPrice(trueMonthlyCost(l))}/mo • Monthly cost £{monthly}/mo (utilities £{l.bills_estimate_monthly} + council tax Band {l.council_tax_band} £{l.council_tax_monthly}{l.keeping_fees_monthly?` + keeping fees £${l.keeping_fees_monthly}`:''})</div>
      <div style={{fontWeight:700}}>{l.title}</div>
      <div style={{color:'#5a6b7f',fontSize:14}}>{l.address}, {l.city}{l.county?', '+l.county:''} {l.postcode||''} • {l.bedrooms} bed • {l.bathrooms} bath • {l.property_type}{l.tenure?' • '+l.tenure:''}{l.build_year?' • Built '+l.build_year:''}</div>
      {(l.house_size||l.land_size) && <div style={{fontSize:13,color:'#5a6b7f'}}>House size: {l.house_size||'-'} • Land size: {l.land_size||'-'}</div>}
      {l.key_features && <div style={{fontSize:13}}>⭐ {l.key_features}</div>}
      <div style={{marginTop:8}}>
        {l.tenure && <span className="tag">📜 {l.tenure}</span>}<span className="tag">🏠 {l.property_type}</span>
        {l.epc_rating && <span className="tag">⚡ EPC {l.epc_rating}</span>}
        {l.garden && <span className="tag">🌿 Garden</span>}{(l.car_park||l.parking) && <span className="tag">🚗 Car Park</span>}
        {l.is_new_build && <span className="tag">✨ Newly Built</span>}{l.buying_scheme && <span className="tag">🤝 Buying Scheme</span>}{l.is_auction && <span className="tag">🔨 Auction</span>}
        {l.restrictions && <span className="tag">🚫 {l.restrictions}</span>}
        {l.rights_of_way && l.rights_of_way!=='None known' && <span className="tag">🚶 {l.rights_of_way}</span>}
        {l.pets_allowed && <span className="tag">🐾 Pet friendly</span>}{l.is_verified && <span className="tag">✅ Verified</span>}
      </div>
      <div style={{display:'flex',gap:8,marginTop:12}}><Link href={`/property/${l.id}`} className="btn" style={{flex:1,textAlign:'center'}}>View home</Link></div>
    </div></div>);
}
