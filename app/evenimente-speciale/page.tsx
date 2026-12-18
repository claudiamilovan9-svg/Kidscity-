import { pageSeo } from "@/lib/seo";
import EventsCalendar from "@/components/events-calendar";
import Link from "next/link";
export const metadata = pageSeo("/evenimente-speciale");

export default function SpecialEventsPage(){return <main className="listing-page"><div style={{maxWidth:1120,margin:"24px auto",padding:"24px",borderRadius:22,background:"#f8f1ff",color:"#34294b"}}><span className="eyebrow">EVENIMENTE SPECIALE</span><h1>🎄 Magia Crăciunului în KidsCity</h1><p>Târguri, colinde, ateliere și spectacole pentru întreaga familie.</p><div style={{display:"flex",gap:14,flexWrap:"wrap"}}><Link href="/vacanta-de-iarna" className="text-link">❄️ Vacanța de iarnă cu KidsCity →</Link><Link href="/evenimente">Vezi calendarul general →</Link></div></div><EventsCalendar christmasOnly/></main>}