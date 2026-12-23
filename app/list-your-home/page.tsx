"use client";
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { UK_LOCATIONS, COUNTIES } from '@/lib/locations';
export default function ListYourHome() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ address:'', county:'Lancashire', city:'Preston', postcode:'', photos:[] as string[], floorplan_url:'', type:'sale', price:300000, bedrooms:3, bathrooms:1, title:'', email:'', contact_preference:'email', contact_email:'', contact_phone:'', viewing_slots:[] as string[], slot_date:'', slot_time:'10:00', property_type:'Semi-Detached', tenure:'Freehold', garden:false, car_park:false, is_new_build:false, buying_scheme:false, is_auction:false, pets_allowed:false, bills_included:false, description:'', build_year:2000, key_features:'', land_size:'', house_size:'', council_tax_band:'B', council_tax_monthly:135, bills_estimate_monthly:190, epc_rating:'C', rights_of_way:'None known', restrictions:'', keeping_fees_monthly:0 });
  const [done, setDone] = useState(false); const [saving, setSaving] = useState(false);
  useEffect(()=>{ const q=new URLSearchParams(window.location.search); if(q.get('paid')==='1' && q.get('listing_id')){ fetch('/api/verify-payment',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:q.get('session_id'),listingId:q.get('listing_id')})}).then(async r=>{const j=await r.json(); if(r.ok&&j.ok) setDone(true); else alert('Payment could not be verified: '+(j.error||'unknown')+'. Your listing is not live yet.');}); } if(q.get('cancelled')==='1'){ alert('Payment cancelled. Your listing is saved as pending and is not live yet.'); } },[]);
  const F = (k:string,v:any)=>setForm((f:any)=>({...f,[k]:v}));
  const fee = form.type === 'rent' ? 49 : 99;
  const monthlyCost = Number(form.bills_estimate_monthly) + Number(form.council_tax_monthly) + Number(form.keeping_fees_monthly);

  async function uploadFile(file: File, isFloorplan=false) {
    const name = Date.now() + '-' + file.name.replace(/[^a-zA-Z0-9.]/g,'-');
    const { error } = await supabase.storage.from('listing-photos').upload(name, file);
    if (!error) {
      const { data } = supabase.storage.from('listing-photos').getPublicUrl(name);
      if (isFloorplan) F('floorplan_url', data.publicUrl); else setForm(f=>({...f, photos:[...f.photos, data.publicUrl]}));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { const url = reader.result as string; if (isFloorplan) F('floorplan_url', url); else setForm(f=>({...f, photos:[...f.photos, url]})); };
    reader.readAsDataURL(file);
  }
  async function publish() {
    setSaving(true);
    const { data, error } = await supabase.from('listings').insert({ title: form.title || `${form.bedrooms}-bed ${form.property_type} in ${form.city}`, address: form.address, county: form.county, city: form.city, postcode: form.postcode, photos: form.photos, floorplan_url: form.floorplan_url, listing_type: form.type, price: form.price, bedrooms: form.bedrooms, bathrooms: form.bathrooms, property_type: form.property_type, tenure: form.tenure, garden: form.garden, car_park: form.car_park, parking: form.car_park, is_new_build: form.is_new_build, buying_scheme: form.buying_scheme, is_auction: form.is_auction, pets_allowed: form.pets_allowed, bills_included: form.bills_included, description: form.description, build_year: form.build_year, key_features: form.key_features, land_size: form.land_size, house_size: form.house_size, council_tax_band: form.council_tax_band, council_tax_monthly: form.council_tax_monthly, bills_estimate_monthly: form.bills_estimate_monthly, epc_rating: form.epc_rating, rights_of_way: form.rights_of_way, restrictions: form.restrictions, keeping_fees_monthly: form.keeping_fees_monthly, contact_preference: form.contact_preference, contact_email: form.contact_email || form.email, contact_phone: form.contact_phone, viewing_slots: form.viewing_slots, agent_name: form.type==='rent' ? 'HouseFriendly Landlord' : 'HouseFriendly Private Seller', is_private_seller: form.type==='sale', status: 'pending_payment' }).select('id').single();
    if (error || !data) { setSaving(false); alert('Could not save listing. Error: ' + (error?.message||'unknown')); return; }
    try {
      const res = await fetch('/api/checkout', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type: form.type, listingId: data.id, email: form.contact_email || form.email }) });
      const j = await res.json();
      if (!res.ok || !j.url) throw new Error(j.error || 'Checkout failed');
      window.location.href = j.url;
    } catch(e:any) { setSaving(false); alert('Listing saved as pending, but payment could not start: ' + e.message + ' Check STRIPE_SECRET_KEY is set in Vercel.'); }
  }
  if (done) return <div className="container" style={{padding:40}}><h1>🎉 Your home is live!</h1><p>{form.property_type} • {form.tenure} • Built {form.build_year} • EPC {form.epc_rating}</p><a href="/" className="btn">See it in search →</a></div>;
  return (<div className="container" style={{maxWidth:680,padding:'30px 20px'}}>
    <h1>List Your Home</h1>
    <p>For sellers: List for £99, get enquiries direct, no commission. For landlords: List for £49. For agents: £0 per month, pay £149 per sale or £49 per rental only when it sells or lets.</p>
    <div style={{display:'flex',gap:8}}>{[1,2,3].map(n=><div key={n} style={{flex:1,height:8,borderRadius:999,background:n<=step?'#FF6B4A':'#eee'}}></div>)}</div>
    {step===1 && <div className="panel" style={{marginTop:16}}><h3>Step 1 — Address, Property Type & Tenure</h3>
      <label className="label">County</label><select className="input" value={form.county} onChange={e=>{F('county',e.target.value); F('city', UK_LOCATIONS[e.target.value][0]);}}>{COUNTIES.map(c=><option key={c}>{c}</option>)}</select>
      <label className="label">City / Town</label><select className="input" value={form.city} onChange={e=>F('city',e.target.value)}>{UK_LOCATIONS[form.county].map(c=><option key={c}>{c}</option>)}</select>
      <label className="label">Postcode</label><input className="input" value={form.postcode} onChange={e=>F('postcode',e.target.value)} placeholder="e.g. PR4 0AB" />
      <label className="label">Address</label><input className="input" value={form.address} onChange={e=>F('address',e.target.value)} placeholder="28 Hoyles Lane, Cottam" />
      <label className="label">For Sale or To Rent?</label><select className="input" value={form.type} onChange={e=>F('type',e.target.value)}><option value="sale">For Sale — Seller £99 / Agent £149 on sale</option><option value="rent">To Rent — Landlord £49 / Agent £49 on let</option></select>
      <label className="label">Property Type</label><select className="input" value={form.property_type} onChange={e=>F('property_type',e.target.value)}><option>Detached</option><option>Semi-Detached</option><option>Terraced</option><option>Flat</option><option>Bungalow</option><option>Land</option><option>Park Home</option></select>
      <label className="label">Tenure Type</label><select className="input" value={form.tenure} onChange={e=>F('tenure',e.target.value)}><option>Freehold</option><option>Leasehold</option><option>Share of Freehold</option></select>
      <label className="label">Build Year</label><input className="input" type="number" value={form.build_year} onChange={e=>F('build_year',Number(e.target.value))} />
      <label className="label">House Size (e.g. 95 sq m / 1022 sq ft)</label><input className="input" value={form.house_size} onChange={e=>F('house_size',e.target.value)} />
      <label className="label">Land Size (e.g. 0.08 acre / 320 sq m garden)</label><input className="input" value={form.land_size} onChange={e=>F('land_size',e.target.value)} />
      <button className="btn" onClick={()=>setStep(2)}>Continue →</button></div>}
    {step===2 && <div className="panel" style={{marginTop:16}}><h3>Step 2 — Price, Monthly Cost & Features</h3>
      <label className="label">Price (£)</label><input className="input" type="number" value={form.price} onChange={e=>F('price',Number(e.target.value))} />
      <label className="label">Bedrooms</label><input className="input" type="number" value={form.bedrooms} onChange={e=>F('bedrooms',Number(e.target.value))} />
      <label className="label">Bathrooms</label><input className="input" type="number" value={form.bathrooms} onChange={e=>F('bathrooms',Number(e.target.value))} />
      <h4>Monthly Cost (utilities + council tax + keeping fees)</h4>
      <label className="label">Utilities estimate £/month</label><input className="input" type="number" value={form.bills_estimate_monthly} onChange={e=>F('bills_estimate_monthly',Number(e.target.value))} />
      <label className="label">Council Tax Band</label><select className="input" value={form.council_tax_band} onChange={e=>F('council_tax_band',e.target.value)}>{['A','B','C','D','E','F','G','H'].map(b=><option key={b}>{b}</option>)}</select>
      <label className="label">Council Tax £/month</label><input className="input" type="number" value={form.council_tax_monthly} onChange={e=>F('council_tax_monthly',Number(e.target.value))} />
      <label className="label">Keeping Fees £/month (service charge / ground rent / upkeep, 0 if none)</label><input className="input" type="number" value={form.keeping_fees_monthly} onChange={e=>F('keeping_fees_monthly',Number(e.target.value))} />
      <p><b>Monthly cost on top of {form.type==='rent'?'rent':'mortgage'}: £{monthlyCost}/mo</b> (utilities £{form.bills_estimate_monthly} + council tax £{form.council_tax_monthly} + keeping fees £{form.keeping_fees_monthly})</p>
      <label className="label">Energy Performance Certificate (EPC)</label><select className="input" value={form.epc_rating} onChange={e=>F('epc_rating',e.target.value)}>{['A','B','C','D','E','F','G'].map(b=><option key={b}>{b}</option>)}</select>
      <label className="label">Title</label><input className="input" value={form.title} onChange={e=>F('title',e.target.value)} />
      <label className="label">Key Features (comma separated)</label><input className="input" value={form.key_features} onChange={e=>F('key_features',e.target.value)} placeholder="South-facing garden, New kitchen, Near station" />
      <label className="label">Description</label><input className="input" value={form.description} onChange={e=>F('description',e.target.value)} />
      <label className="label">Rights of Way</label><select className="input" value={form.rights_of_way} onChange={e=>F('rights_of_way',e.target.value)}><option>None known</option><option>Private rights of way</option><option>Public rights of way</option><option>Private and public rights of way</option></select>
      <label className="label">Restrictions</label><select className="input" value={form.restrictions} onChange={e=>F('restrictions',e.target.value)}><option value="">None</option><option>No smoking</option><option>No pets</option><option>No smoking / No pets</option><option>Other - see description</option></select>
      <h4>Features — tick all that apply</h4>
      <label style={{display:'block'}}><input type="checkbox" checked={form.garden} onChange={e=>F('garden',e.target.checked)} /> 🌿 Garden</label>
      <label style={{display:'block'}}><input type="checkbox" checked={form.car_park} onChange={e=>F('car_park',e.target.checked)} /> 🚗 Car Park</label>
      <label style={{display:'block'}}><input type="checkbox" checked={form.is_new_build} onChange={e=>F('is_new_build',e.target.checked)} /> ✨ Newly Built</label>
      <label style={{display:'block'}}><input type="checkbox" checked={form.buying_scheme} onChange={e=>F('buying_scheme',e.target.checked)} /> 🤝 Buying Scheme</label>
      <label style={{display:'block'}}><input type="checkbox" checked={form.is_auction} onChange={e=>F('is_auction',e.target.checked)} /> 🔨 Auction</label>
      <label style={{display:'block'}}><input type="checkbox" checked={form.pets_allowed} onChange={e=>F('pets_allowed',e.target.checked)} /> 🐾 Pets Allowed</label>
      <label style={{display:'block'}}><input type="checkbox" checked={form.bills_included} onChange={e=>F('bills_included',e.target.checked)} /> 💡 Bills Included</label>
      <h4>📸 House Photos — import from device</h4><input className="input" type="file" accept="image/*" multiple onChange={e=>{Array.from(e.target.files||[]).forEach(f=>uploadFile(f,false));}} />{form.photos.length>0 && <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{form.photos.map((p,i)=><img key={i} src={p} style={{width:90,height:70,objectFit:'cover',borderRadius:8}} />)}</div>}
      <h4>📐 Floorplan — import from device</h4><input className="input" type="file" accept="image/*,.pdf" onChange={e=>{const f=e.target.files?.[0]; if(f) uploadFile(f,true);}} />{form.floorplan_url && <p>✅ Floorplan added</p>}
      <h4>📞 How should buyers contact you?</h4>
      <label className="label">Seller Preference</label><select className="input" value={form.contact_preference} onChange={e=>F('contact_preference',e.target.value)}><option value="email">Email only</option><option value="phone">Phone only</option><option value="both">Email and Phone</option><option value="viewing_only">Viewing booking only - hide email and phone</option></select>
      {(form.contact_preference==='email'||form.contact_preference==='both') && <><label className="label">Contact Email (shown to signed-in buyers)</label><input className="input" value={form.contact_email} onChange={e=>F('contact_email',e.target.value)} placeholder="you@example.com" /></>}
      {(form.contact_preference==='phone'||form.contact_preference==='both') && <><label className="label">Contact Phone (shown to signed-in buyers)</label><input className="input" value={form.contact_phone} onChange={e=>F('contact_phone',e.target.value)} placeholder="07xxx xxx xxx" /></>}
      <h4>🗓️ Viewing Time Slots</h4><p style={{fontSize:14,color:'#5a6b7f'}}>Add times buyers can book. Signed-in buyers will see these on your listing.</p>
      <label className="label">Viewing Date</label><input className="input" type="date" value={form.slot_date} onChange={e=>F('slot_date',e.target.value)} />
      <label className="label">Viewing Time</label><input className="input" type="time" value={form.slot_time} onChange={e=>F('slot_time',e.target.value)} />
      <button type="button" className="btn btn-outline" onClick={()=>{if(!form.slot_date){alert('Pick a date first');return;} const s=form.slot_date+' '+form.slot_time; if(!form.viewing_slots.includes(s)) F('viewing_slots',[...form.viewing_slots,s]);}}>➕ Add Viewing Slot</button>
      {form.viewing_slots.length>0 && <div style={{marginTop:10}}>{form.viewing_slots.map((s,i)=><div key={i} style={{display:'flex',justifyContent:'space-between',padding:'6px 0'}}><span>🗓️ {s}</span><button type="button" onClick={()=>F('viewing_slots',form.viewing_slots.filter((_,x)=>x!==i))}>Remove</button></div>)}</div>}
      <label className="label">Your Email</label><input className="input" value={form.email} onChange={e=>F('email',e.target.value)} />
      <div style={{display:'flex',gap:8,marginTop:12}}><button className="btn btn-outline" onClick={()=>setStep(1)}>← Back</button><button className="btn" onClick={()=>setStep(3)}>Continue →</button></div></div>}
    {step===3 && <div className="panel" style={{marginTop:16}}><h3>Step 3 — Review & Publish</h3>
      <p><b>{form.title||'Your home'}</b><br/>{form.address}, {form.city}, {form.county}, {form.postcode} • {form.photos.length} photo(s){form.floorplan_url?' • Floorplan added':''}<br/>{form.bedrooms} bed • {form.bathrooms} bath • {form.property_type} • {form.tenure} • Built {form.build_year}<br/>House size: {form.house_size||'-'} • Land size: {form.land_size||'-'}<br/>EPC {form.epc_rating} • Council Tax Band {form.council_tax_band} (£{form.council_tax_monthly}/mo) • Utilities £{form.bills_estimate_monthly}/mo • Keeping fees £{form.keeping_fees_monthly}/mo<br/><b>Monthly cost: £{monthlyCost}/mo</b> + {form.type==='rent'?'rent':'mortgage'}<br/>Rights: {form.rights_of_way} • Restrictions: {form.restrictions||'None'}<br/>Contact preference: {form.contact_preference} {form.contact_email} {form.contact_phone}<br/>Viewing slots: {form.viewing_slots.join(', ')||'None added'}<br/>Key features: {form.key_features}<br/>{form.description}</p>
      <p>{form.garden&&'🌿 Garden '}{form.car_park&&'🚗 Car Park '}{form.is_new_build&&'✨ Newly Built '}{form.buying_scheme&&'🤝 Buying Scheme '}{form.is_auction&&'🔨 Auction '}</p>
      <div style={{background:'#E8FDF2',padding:14,borderRadius:12}}><b>Fee: £{fee}</b> — Sellers £99 no commission, Landlords £49, Agents £0/mo then £149 sale / £49 rental on success.</div>
      <div style={{display:'flex',gap:8,marginTop:12}}><button className="btn btn-outline" onClick={()=>setStep(2)}>← Back</button><button className="btn" disabled={saving} onClick={publish}>{saving?'Going to Stripe...':'Pay & Publish'}</button></div></div>}
  </div>);
}
