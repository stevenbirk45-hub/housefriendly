"use client";
import { useEffect, useState } from 'react';
import { supabase, Listing } from '@/lib/supabase';
import ListingCard from '@/components/ListingCard';
export default function Saved() {
  const [listings, setListings] = useState<Listing[]>([]); const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => { const s = JSON.parse(localStorage.getItem('hf_saved') || '[]'); setSaved(s); supabase.from('listings').select('*').in('id', s.length ? s : ['none']).then(({data}) => { if (data) setListings(data as Listing[]); }); }, []);
  return (<div className="container" style={{padding:'30px 20px'}}><h1>❤️ Saved Homes ({saved.length})</h1>{saved.length===0 ? <p>No saved homes yet. Tap 🤍 on any listing to save it here.</p> : <div className="grid">{listings.map(l => <ListingCard key={l.id} l={l} saved={true} onSave={(id)=>{ const n=saved.filter(x=>x!==id); setSaved(n); localStorage.setItem('hf_saved', JSON.stringify(n)); setListings(listings.filter(x=>x.id!==id)); }} />)}</div>}<a href="/" className="btn">← Back to search</a></div>);
}
