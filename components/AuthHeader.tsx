"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
export default function AuthHeader() {
  const [user, setUser] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const [name, setName] = useState('');
  useEffect(() => { const s = localStorage.getItem('hf_user'); if (s) setUser(s); }, []);
  const savedCount = typeof window !== 'undefined' ? (JSON.parse(localStorage.getItem('hf_saved') || '[]').length) : 0;
  if (!user) return (<><button className="btn btn-outline" onClick={() => setShow(!show)}>Sign In</button>{show && <div style={{position:'absolute',top:64,right:20,background:'#fff',padding:16,borderRadius:12,boxShadow:'0 10px 30px rgba(0,0,0,.15)',zIndex:30}}><p><b>Welcome to HouseFriendly!</b><br/>Enter your name to sign in (demo auth — connect Supabase Auth later)</p><input className="input" placeholder="Your name, e.g. Alex" value={name} onChange={e=>setName(e.target.value)} /><button className="btn" style={{width:'100%'}} onClick={() => { if(name){ localStorage.setItem('hf_user', name); setUser(name); setShow(false);} }}>Sign In as {name || 'Guest'}</button></div>}<Link href="/saved" className="btn btn-outline">❤️ Saved</Link></>);
  return (<><span style={{fontWeight:700}}>Welcome, {user} 👋</span><Link href="/saved" className="btn btn-outline">❤️ Saved</Link><button className="btn btn-outline" onClick={() => { localStorage.removeItem('hf_user'); setUser(null); }}>Sign Out</button></>);
}
