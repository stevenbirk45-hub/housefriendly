"use client";
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
export default function ListYourHome() {
  const [step, setStep] = useState(1); const [form, setForm] = useState({ address:'', city:'Preston', type:'sale', price:300000, bedrooms:3, title:'', email:'' });
  const [done, setDone] = useState(false); const [saving, setSaving] = useState(false);
  const savingVsAgent = Math.round(form.price * 0.0142 - 99);
  async function publish() {
    setSaving(true);
    const { error } = await supabase.from('listings').insert({ title: form.title || `${form.bedrooms}-bed home in ${form.city}`, address: form.address, city: form.city, listing_type: form.type, price: form.price, bedrooms: form.bedrooms, agent_name: 'HouseFriendly Private Seller', is_private_seller: true, status: 'live' });
    setSaving(false);
    if (error) alert('Could not publish — check Supabase setup. Error: ' + error.message);
    else setDone(true);
  }
  if (done) return <div className="container" style={{padding:40}}><h1>🎉 Your home is live on HouseFriendly.co.uk!</h1><p>You saved ~£{savingVsAgent.toLocaleString()} vs a 1.42% agent fee.</p><p>TODO in production: Connect Stripe £99 checkout before publish — see lib/stripe.ts</p><a href="/" className="btn">See it in search →</a></div>;
  return (<div className="container" style={{maxWidth:640,padding:'30px 20px'}}><h1>List Your Home — £99 (Landlords £49)</h1><p>No commission. No £1,636/mo. You keep control.</p><div style={{display:'flex',gap:8}}>{[1,2,3].map(n=><div key={n} style={{flex:1,height:8,borderRadius:999,background: n<=step ? '#FF6B4A' : '#eee'}}></div>)}</div>
    {step===1 && <div className="panel" style={{marginTop:16}}><h3>Step 1 — Address</h3><input className="input" placeholder="Address — e.g. 28 Hoyles Lane, Cottam" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} /><select className="input" value={form.city} onChange={e=>setForm({...form,city:e.target.value})}><option>Preston</option><option>Liverpool</option><option>Manchester</option></select><select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option value="sale">For Sale</option><option value="rent">To Rent</option></select><button className="btn" onClick={()=>setStep(2)}>Continue →</button></div>}
    {step===2 && <div className="panel" style={{marginTop:16}}><h3>Step 2 — Price & Details</h3><label className="label">Price (£)</label><input className="input" type="number" value={form.price} onChange={e=>setForm({...form,price:Number(e.target.value)})} /><label className="label">Bedrooms</label><input className="input" type="number" value={form.bedrooms} onChange={e=>setForm({...form,bedrooms:Number(e.target.value)})} /><label className="label">Title</label><input className="input" placeholder="e.g. Bright 3-bed terrace near station" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /><label className="label">Email</label><input className="input" placeholder="you@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /><div style={{display:'flex',gap:8}}><button className="btn btn-outline" onClick={()=>setStep(1)}>← Back</button><button className="btn" onClick={()=>setStep(3)}>Continue →</button></div></div>}
    {step===3 && <div className="panel" style={{marginTop:16}}><h3>Step 3 — Review & Publish</h3><p><b>{form.title || 'Your home'}</b><br/>{form.address}, {form.city}<br/>{form.bedrooms} bed • {form.type} • £{form.price.toLocaleString()}</p><div style={{background:'#E8FDF2',padding:14,borderRadius:12}}><b>You save ~£{savingVsAgent.toLocaleString()}</b> vs 1.42% agent fee (£{Math.round(form.price*0.0142).toLocaleString()} — £99 HouseFriendly fee)</div><p style={{fontSize:13,color:'#5a6b7f'}}>In production this step goes to Stripe Checkout £99. In this starter it publishes directly so you can test.</p><div style={{display:'flex',gap:8}}><button className="btn btn-outline" onClick={()=>setStep(2)}>← Back</button><button className="btn btn-green" onClick={publish} disabled={saving}>{saving ? 'Publishing…' : 'Publish for £99 →'}</button></div></div>}
  </div>);
}
