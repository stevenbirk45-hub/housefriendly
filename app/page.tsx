"use client";
import { useEffect, useState } from 'react';
import { supabase, Listing, trueMonthlyCost } from '@/lib/supabase';
import ListingCard from '@/components/ListingCard';
import { UK_LOCATIONS, COUNTIES } from '@/lib/locations';
const FALLBACK: Listing[] = [
  { id:'1', title:'Bright 3-bed terrace near station', address:'12 Lark Lane, Fulwood', city:'Preston', postcode:'PR2 3AA', listing_type:'rent', price:1150, bedrooms:3, bathrooms:1, property_type:'Terraced', description:'', photos:[], epc_rating:'B', council_tax_band:'B', council_tax_monthly:135, bills_estimate_monthly:190, broadband_mbps:150, pets_allowed:true, bills_included:false, garden:true, parking:true, car_park:true, tenure:'Leasehold', is_new_build:false, is_auction:false, buying_scheme:false, agent_name:'HouseFriendly Verified', agent_score:4.9, agent_avg_days:21, agent_pct_asking:97.5, price_history:[], status:'live', is_verified:true, is_private_seller:false, created_at:'2026-12-10' },
  { id:'2', title:'Family 4-bed semi, garden', address:'28 Hoyles Lane, Cottam', city:'Preston', postcode:'PR4 0AB', listing_type:'sale', price:325000, bedrooms:4, bathrooms:2, property_type:'Semi-Detached', description:'', photos:[], epc_rating:'C', council_tax_band:'C', council_tax_monthly:165, bills_estimate_monthly:210, broadband_mbps:150, pets_allowed:true, bills_included:false, garden:true, parking:true, car_park:true, tenure:'Freehold', is_new_build:false, is_auction:false, buying_scheme:false, agent_name:'HouseFriendly Private Seller', agent_score:5.0, agent_avg_days:18, agent_pct_asking:98, price_history:[], status:'live', is_verified:true, is_private_seller:true, created_at:'2026-12-01' },
  { id:'3', title:'2-bed apartment, Baltic Triangle', address:'14 Jamaica Street', city:'Liverpool', postcode:'L1 0AA', listing_type:'rent', price:1250, bedrooms:2, bathrooms:2, property_type:'Flat', description:'', photos:[], epc_rating:'A', council_tax_band:'B', council_tax_monthly:140, bills_estimate_monthly:175, broadband_mbps:200, pets_allowed:true, bills_included:false, garden:false, parking:true, car_park:true, tenure:'Leasehold', is_new_build:true, is_auction:false, buying_scheme:false, agent_name:'Liverpool Lets', agent_score:4.8, agent_avg_days:22, agent_pct_asking:97, price_history:[], status:'live', is_verified:true, is_private_seller:false, created_at:'2026-12-12' },
];
export default function Home() {
  const [listings, setListings] = useState<Listing[]>(FALLBACK);
  const [city, setCity] = useState(''); const [county, setCounty] = useState(''); const [postcode, setPostcode] = useState(''); const [type, setType] = useState('all');
  const [minPrice, setMinPrice] = useState(''); const [maxPrice, setMaxPrice] = useState('');
  const [minBeds, setMinBeds] = useState(''); const [maxBeds, setMaxBeds] = useState('');
  const [propType, setPropType] = useState(''); const [tenure, setTenure] = useState('');
  const [minBath, setMinBath] = useState(''); const [maxBath, setMaxBath] = useState('');
  const [minTrue, setMinTrue] = useState(''); const [maxTrue, setMaxTrue] = useState('');
  const [mustGarden, setMustGarden] = useState(false); const [mustCarPark, setMustCarPark] = useState(false);
  const [mustNew, setMustNew] = useState(false); const [mustScheme, setMustScheme] = useState(false); const [mustAuction, setMustAuction] = useState(false);
  const [pets, setPets] = useState(false); const [showAdv, setShowAdv] = useState(false);
  const [sort, setSort] = useState('recent'); const [view, setView] = useState<'list'|'map'>('list');
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => { const q = new URLSearchParams(window.location.search); const qt=q.get('type'); if(qt==='rent'||qt==='sale') setType(qt); const s = localStorage.getItem('hf_saved'); if (s) setSaved(JSON.parse(s)); supabase.from('listings').select('*').eq('status','live').order('created_at',{ascending:false}).then(({data}) => { if (data && data.length) setListings(data as Listing[]); }); }, []);
  const toggleSave = (id: string) => { const next = saved.includes(id) ? saved.filter(x=>x!==id) : [...saved, id]; setSaved(next); localStorage.setItem('hf_saved', JSON.stringify(next)); };
  const filtered = listings.filter(l => (!city || l.city.toLowerCase().includes(city.toLowerCase())) && (!county || (l.county||'').toLowerCase()===county.toLowerCase()) && (!postcode || (l.postcode||'').toLowerCase().includes(postcode.toLowerCase())) && (type==='all' || l.listing_type===type) && (!minPrice || l.price>=Number(minPrice)) && (!maxPrice || l.price<=Number(maxPrice)) && (!minBeds || l.bedrooms>=Number(minBeds)) && (!maxBeds || l.bedrooms<=Number(maxBeds)) && (!propType || l.property_type===propType) && (!tenure || (l.tenure||'')===tenure) && (!minBath || l.bathrooms>=Number(minBath)) && (!maxBath || l.bathrooms<=Number(maxBath)) && (!minTrue || trueMonthlyCost(l)>=Number(minTrue)) && (!maxTrue || trueMonthlyCost(l)<=Number(maxTrue)) && (!mustGarden || l.garden) && (!mustCarPark || l.car_park || l.parking) && (!mustNew || l.is_new_build) && (!mustScheme || l.buying_scheme) && (!mustAuction || l.is_auction) && (!pets || l.pets_allowed));
  const sorted = [...filtered].sort((a,b) => sort==='highest' ? b.price-a.price : sort==='lowest' ? a.price-b.price : sort==='oldest' ? new Date(a.created_at).getTime()-new Date(b.created_at).getTime() : new Date(b.created_at).getTime()-new Date(a.created_at).getTime());
  const clear = () => { setCity(''); setCounty(''); setPostcode(''); setMinPrice(''); setMaxPrice(''); setMinBeds(''); setMaxBeds(''); setPropType(''); setTenure(''); setMinBath(''); setMaxBath(''); setMinTrue(''); setMaxTrue(''); setMustGarden(false); setMustCarPark(false); setMustNew(false); setMustScheme(false); setMustAuction(false); setPets(false); };
  return (<div className="container">
    <section className="hero"><h1>The friendly way<br/>to find a <em>home.</em></h1><p>True monthly costs. Verified listings. No £1,636/mo agent tax. Landlords now only £49.</p>
    <div className="search-card">
      <span style={{fontWeight:800,alignSelf:'center'}}>{type==='rent'?'🏠 To Rent':type==='sale'?'🔑 To Buy':'🏠 Buy & Rent across the UK'}</span>
      <select value={county} onChange={e=>{setCounty(e.target.value);setCity('');}}><option value="">County: All UK</option>{COUNTIES.map(c=><option key={c}>{c}</option>)}</select>
      <select value={city} onChange={e=>setCity(e.target.value)}><option value="">City: Any</option>{(county?UK_LOCATIONS[county]:Object.values(UK_LOCATIONS).flat()).map(c=><option key={c}>{c}</option>)}</select>
      <input placeholder="Postcode e.g. PR1, M1, SW1" value={postcode} onChange={e=>setPostcode(e.target.value)} style={{width:150}} />
      <input placeholder="Min price" value={minPrice} onChange={e=>setMinPrice(e.target.value)} style={{width:110}} />
      <input placeholder="Max price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} style={{width:110}} />
      <select value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">Sort: Recently Added</option><option value="highest">Sort: Highest Price</option><option value="lowest">Sort: Lowest Price</option><option value="oldest">Sort: Oldest Listed</option></select>
      <button className="btn">Search</button>
    </div>
    <div className="row" style={{marginTop:12}}>
      <select value={minBeds} onChange={e=>setMinBeds(e.target.value)}><option value="">Min Beds</option><option>0</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select>
      <select value={maxBeds} onChange={e=>setMaxBeds(e.target.value)}><option value="">Max Beds</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select>
      <select value={propType} onChange={e=>setPropType(e.target.value)}><option value="">Property Type: Any</option><option>Detached</option><option>Semi-Detached</option><option>Terraced</option><option>Flat</option><option>Bungalow</option><option>Land</option><option>Park Home</option></select>
      <button className="btn btn-outline" onClick={()=>setShowAdv(!showAdv)}>{showAdv ? 'Hide Advanced ▲' : 'Advanced Filters ▼'}</button>
      <div><button className={`btn ${view==='list'?'':'btn-outline'}`} onClick={()=>setView('list')}>☰ List</button> <button className={`btn ${view==='map'?'':'btn-outline'}`} onClick={()=>setView('map')}>🗺️ Map</button></div>
    </div>
    {showAdv && <div className="adv"><h3>Advanced Filters</h3><div className="row">
      <div><label className="label">Min Bathroom</label><input className="input" placeholder="e.g. 1" value={minBath} onChange={e=>setMinBath(e.target.value)} /></div>
      <div><label className="label">Max Bathroom</label><input className="input" placeholder="e.g. 3" value={maxBath} onChange={e=>setMaxBath(e.target.value)} /></div>
      <div><label className="label">Min True Cost /mo</label><input className="input" placeholder="e.g. 800" value={minTrue} onChange={e=>setMinTrue(e.target.value)} /></div>
      <div><label className="label">Max True Cost /mo</label><input className="input" placeholder="e.g. 1800" value={maxTrue} onChange={e=>setMaxTrue(e.target.value)} /></div>
      <div><label className="label">Tenure Type</label><select className="input" value={tenure} onChange={e=>setTenure(e.target.value)}><option value="">Any Tenure</option><option>Freehold</option><option>Leasehold</option><option>Share of Freehold</option></select></div>
    </div><h4>Must Contain</h4><div className="row">
      <label><input type="checkbox" checked={mustGarden} onChange={e=>setMustGarden(e.target.checked)} /> Garden</label>
      <label><input type="checkbox" checked={mustCarPark} onChange={e=>setMustCarPark(e.target.checked)} /> Car Park</label>
      <label><input type="checkbox" checked={mustNew} onChange={e=>setMustNew(e.target.checked)} /> Newly Built</label>
      <label><input type="checkbox" checked={mustScheme} onChange={e=>setMustScheme(e.target.checked)} /> Buying Scheme</label>
      <label><input type="checkbox" checked={mustAuction} onChange={e=>setMustAuction(e.target.checked)} /> Auction</label>
      <label><input type="checkbox" checked={pets} onChange={e=>setPets(e.target.checked)} /> Pets Allowed</label>
    </div></div>}
    <div className="filters"><button className="chip" onClick={()=>{setCounty('Lancashire');setCity('Preston');}}>📍 Preston</button><button className="chip" onClick={()=>{setCounty('Greater London');setCity('London');}}>📍 London</button><button className="chip" onClick={()=>{setCounty('Greater Manchester');setCity('Manchester');}}>📍 Manchester</button><button className="chip" onClick={()=>{setCounty('Scotland');setCity('Edinburgh');}}>📍 Edinburgh</button><button className="chip" onClick={()=>{setCounty('Wales');setCity('Cardiff');}}>📍 Cardiff</button><button className="chip" onClick={clear}>Clear all filters</button></div>
    </section>
    <h2>{sorted.length} homes in {city || 'the UK'} {saved.length ? `• ${saved.length} saved ❤️` : ''}</h2>
    {view==='map' ? <div><div className="map">{sorted.map((l,i)=><div key={l.id} className="pin" style={{left: `${10 + (i*28)%75}%`, top: `${15 + (i*37)%65}%`}} onClick={()=>window.location.href=`/property/${l.id}`}>🏠 £{l.price.toLocaleString()}</div>)}<div style={{position:'absolute',bottom:10,left:10,background:'#fff',padding:'8px 12px',borderRadius:999,fontWeight:700}}>🗺️ Map view — homes across the UK — Click a pin to view home</div></div><p style={{fontSize:13,color:'#5a6b7f'}}>Map is a friendly starter map. In production, swap this for Mapbox with real lat/lng (see README).</p></div> : <div className="grid">{sorted.map(l => <ListingCard key={l.id} l={l} saved={saved.includes(l.id)} onSave={toggleSave} />)}</div>}
    {sorted.length===0 && <div className="panel"><h3>No homes match those filters 😕</h3><p>Try widening price, beds, or clearing True Cost. Or try Preston with no other filters.</p><button className="btn" onClick={clear}>Clear all filters</button></div>}
    <section style={{marginTop:40}}><h2>How HouseFriendly is different</h2><div className="grid"><div className="panel"><h3>💷 True Cost</h3><p>Rent + bills + council tax shown upfront.</p></div><div className="panel"><h3>✅ Verified</h3><p>Verified photos, ownership, EPC, price history.</p></div><div className="panel"><h3>👋 Fair pricing</h3><p>Private sellers £99. Landlords £49. Agents £0/mo — pay only when it sells/lets.</p></div></div></section>
  </div>);
}
