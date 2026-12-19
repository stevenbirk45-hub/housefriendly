import './globals.css';
import Link from 'next/link';
import AuthHeader from '@/components/AuthHeader';
export const metadata = { title: 'HouseFriendly.co.uk — Homes across the UK with True Monthly Cost' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><div style={{background:'#FF6B4A',color:'#fff',textAlign:'center',padding:'10px 16px',fontWeight:700,fontSize:14}}>🚀 UK-wide launch — demo listings shown. List your home anywhere in the UK: Sellers £99, Landlords £49, Agents £0/mo. <a href="/list-your-home" style={{color:'#fff',textDecoration:'underline'}}>List Your Home</a></div>
    <header className="header"><div className="container header-inner">
      <Link href="/" className="logo">🏠 House<span>Friendly</span>.co.uk</Link>
      <nav className="nav"><Link href="/?type=rent">Rent</Link><Link href="/?type=sale">Buy</Link><Link href="/list-your-home">List Your Home £99</Link><Link href="/fees">Fees</Link></nav>
      <div style={{marginLeft:'auto',display:'flex',gap:10,alignItems:'center'}}><AuthHeader /><Link href="/list-your-home" className="btn">List Your Home</Link></div>
    </div></header>
    <main>{children}</main>
    <footer className="footer"><div className="container"><div className="footer-grid">
      <div><b>🏠 HouseFriendly.co.uk</b><p>Find a home, not just a listing. True costs. Verified. Friendly.</p></div>
      <div><b>How it works</b><br/><Link href="/how-it-works">How It Works</Link><br/><Link href="/fees">Fees & Pricing</Link><br/><Link href="/why-housefriendly">Why HouseFriendly</Link></div>
      <div><b>Help</b><br/><Link href="/contact">Contact Us</Link><br/><Link href="/terms">Terms</Link><br/><Link href="/privacy">Privacy</Link></div>
      <div><b>Pricing</b><br/>Private Sellers £99<br/>Landlords £49 (new price!)<br/>Agents £0/mo, pay-per-outcome</div>
    </div><p style={{marginTop:16}}>© 2026 HouseFriendly Ltd • Homes across the UK — made to be friendlier than Alternative sites</p></div></footer>
  </body></html>);
}
