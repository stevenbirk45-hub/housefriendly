"use client";
import { useEffect, useState } from 'react';
import { supabase, Listing, trueMonthlyCost, formatPrice } from '@/lib/supabase';
import Link from 'next/link';
export default function PropertyPage({ params }: { params: { id: string } }) {
  const [l, setL] = useState<Listing | null>(null); const [showBook, setShowBook] = useState(false); const [booked, setBooked] = useState(false);
  const [offer, setOffer] = useState(300000); const [offerSent, setOfferSent] = useState(false);
  useEffect(() => { supabase.from('listings').select('*').eq('id', params.id).single().then(({data}) => { if (data) setL(data as Listing); }); }, [params.id]);
  if (!l) return <div className="container" style={{padding:40}}><p>Loading home… If you are running locally without seed data, go back to <Link href="/">search</Link>.</p></div>;
  const trueCost = trueMonthlyCost(l);
  return (<div className="container">
    <div className="detail-hero">🏠<div style={{marginLeft:16}}><div style={{fontSize:18,opacity:.9}}>{l.address}, {l.city}</div><div>{formatPrice(l.price)}{l.listing_type==='rent'?' /mo':''}</div></div></div>
    <div className="detail-grid"><div>
      <div className="panel"><h2>{l.title}</h2><p>{l.bedrooms} bed • {l.bathrooms} bath • {l.property_type} • EPC {l.epc_rating} • {l.broadband_mbps} Mbps</p><p>{l.description || 'Lovely home, verified by HouseFriendly. Book a viewing to see it in person.'}</p><div>{l.pets_allowed && <span className="tag">🐾 Pet friendly</span>}{l.garden && <span className="tag">🌿 Garden</span>}{l.parking && <span className="tag">🅿️ Parking</span>}{l.bills_included && <span className="tag">💡 Bills included</span>}</div></div>
      <div className="panel"><h3>💷 True Monthly Cost</h3><p><b>{formatPrice(trueCost)}/mo</b> — {l.listing_type==='rent' ? `${formatPrice(l.price)} rent + ${formatPrice(l.council_tax_monthly)} council tax (Band ${l.council_tax_band}) + ${formatPrice(l.bills_estimate_monthly)} bills est.` : `Est. mortgage + bills + council tax`}</p><div style={{background:'#eee',borderRadius:999,height:14,overflow:'hidden'}}><div style={{width:'72%',height:'100%',background:'#1DB87A'}}></div></div><small>Rightmove shows headline price only. We show what you actually pay.</small></div>
      <div className="panel"><h3>📉 Price History</h3>{l.price_history?.length ? l.price_history.map((h,i)=><div key={i} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid #eee'}}><span>{h.label} • {h.date}</span><b>{formatPrice(h.price)}</b></div>) : <p>No price drops yet — fairly priced from day one.</p>}</div>
      {l.listing_type==='sale' && <div className="panel"><h3>🤝 Make an Offer</h3><p>Asking: {formatPrice(l.price)}</p><input type="range" min={l.price*0.85} max={l.price*1.05} step={1000} value={offer} onChange={e=>setOffer(Number(e.target.value))} style={{width:'100%'}} /><div style={{fontSize:22,fontWeight:900}}>{formatPrice(offer)}</div><button className="btn" onClick={()=>setOfferSent(true)}>Send offer</button>{offerSent && <p style={{color:'#0a7a52',fontWeight:700}}>✅ Offer sent! Seller will respond within 24h. Check My Offers.</p>}</div>}
    </div><div>
      <div className="panel"><h3>Agent</h3><p>⭐ {l.agent_score} • {l.agent_name}</p><p style={{fontSize:14,color:'#5a6b7f'}}>{l.agent_avg_days} days avg to sell • {l.agent_pct_asking}% of asking achieved</p><button className="btn" style={{width:'100%',marginTop:10}} onClick={()=>setShowBook(true)}>Book a viewing</button>{showBook && <div style={{marginTop:12}}><p className="label">Pick a slot</p><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{['Sat 13 Dec 10:00','Sat 13 Dec 14:00','Sun 14 Dec 11:00'].map(s=><button key={s} className="chip" onClick={()=>setBooked(true)}>{s}</button>)}</div>{booked && <p style={{color:'#0a7a52',fontWeight:700}}>✅ Viewing booked! We emailed you confirmation.</p>}</div>}</div>
      <div className="panel"><h3>📍 Neighbourhood</h3><p>Schools 8.2/10 • Transport 9.1/10 • Noise 7.4/10</p><p style={{fontSize:14}}>Preston Station: 12 mins walk • UCLan: 15 mins • City centre: 10 mins</p></div>
      <Link href="/" className="btn btn-outline" style={{display:'block',textAlign:'center'}}>← Back to search</Link>
    </div></div>
  </div>);
}
