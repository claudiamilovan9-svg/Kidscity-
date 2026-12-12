import { pageSeo } from "@/lib/seo";
import Link from "next/link";
import EventsCalendar from "@/components/events-calendar";
export const metadata = pageSeo("/evenimente");
export default function EventsPage() {
  return <main style={{ minHeight: "100vh", background: "#fffaf4" }}><header className="site-header"><Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link><nav className="desktop-nav"><Link href="/">Acasă</Link><Link href="/activitati">Activități</Link><Link href="/furnizori">Furnizori</Link><Link href="/cinema-pentru-copii">Cinema pentru copii</Link></nav></header><EventsCalendar streamlined /><p style={{maxWidth:1120,margin:"24px auto 0",padding:"0 18px"}}>Evenimente – teatru, ateliere, spectacole, festivaluri și proiecții pentru copii. Pentru cursuri cu înscriere pe termen lung, <Link href="/activitati" style={{color:"#7456d8",fontWeight:700}}>vezi cursurile și activitățile regulate →</Link>.</p><footer><Link href="/">← Înapoi la KidsCity</Link></footer></main>;
}