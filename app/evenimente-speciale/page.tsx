import { pageSeo } from "@/lib/seo";
import EventsCalendar from "@/components/events-calendar";
import Link from "next/link";
export const metadata = pageSeo("/evenimente-speciale");

export default function SpecialEventsPage(){return <main className="listing-page">
  <nav aria-label="Evenimente și cinema" style={{maxWidth:1120,margin:"0 auto",padding:"18px 16px 0",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:10}}>
    <Link className="filter-reset" style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:46}} href="/evenimente">📅 Toate evenimentele</Link>
    <Link className="filter-reset" style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:46}} href="/cinema-pentru-copii">🎬 Cinema pentru copii</Link>
    <Link className="button" style={{width:"100%",justifyContent:"center",minHeight:46}} href="/evenimente-speciale" aria-current="page">🎄 Evenimente speciale</Link>
  </nav>
  <div style={{maxWidth:1120,margin:"24px auto",padding:"24px",borderRadius:22,background:"#f8f1ff",color:"#34294b"}}><span className="eyebrow">EVENIMENTE SPECIALE</span><h1>🎄 Magia Crăciunului în KidsCity</h1><p>Târguri, colinde, ateliere și spectacole pentru întreaga familie.</p><div style={{display:"flex",gap:14,flexWrap:"wrap"}}><Link href="/vacanta-de-iarna" className="text-link">❄️ Vacanța de iarnă cu KidsCity →</Link></div></div><EventsCalendar christmasOnly/></main>}