import { pageSeo } from "@/lib/seo";
import { ThemeLinks } from "@/components/theme-guide";
import Link from "next/link";
import BusolaKidsCity from "@/components/busola-kidscity";
import InstallKidsCity from "@/components/install-kidscity";
import TodayEvents from "@/components/today-events";
import HomeQuickActions from "@/components/home-quick-actions";
import { bucharestDayKey } from "@/lib/catalog-search";
import { isWinterPromo, WINTER_LABEL, WINTER_PATH } from "@/lib/winter-vacation";
export const dynamic = "force-dynamic";
const categories=[["Sport și mișcare","sport-miscare"],["Artă și creativitate","arta-creativitate"],["Educație și STEM","educatie-stem"],["Muzică","muzica"],["Limbi străine","limbi-straine"],["Natură și aventură","natura-aventura"],["Petreceri și evenimente","petreceri-evenimente"],["After-school și îngrijire","after-school-ingrijire"]];
const ages=["0–3 ani","4–6 ani","7–10 ani","11–14 ani","15–18 ani","Toate vârstele"];
const places=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda"];
const mini={display:"flex",gap:8,flexWrap:"wrap" as const,marginTop:10};
export const metadata = pageSeo("/");

export default function Home(){
 return <main className="kc-home">
 {bucharestDayKey(new Date()) >= "2026-12-24" && bucharestDayKey(new Date()) <= "2026-12-26" && <section aria-label="Urare de Crăciun" style={{maxWidth:1120,margin:"10px auto",padding:"0 14px"}}><div style={{background:"#f2efff",border:"1px solid #ded5fa",borderRadius:16,padding:"14px 16px",textAlign:"center",color:"#49358c"}}><h2 style={{fontSize:22,margin:"0 0 5px",lineHeight:1.3}}>🎄 Crăciun fericit! 💜</h2><p style={{fontSize:14,margin:0,lineHeight:1.5}}>KidsCity vă dorește sărbători magice, zâmbete de copii și momente de neuitat în familie! ✨</p></div></section>}
 <HomeQuickActions/>
 <nav aria-label="Ghiduri și calendar" style={{display:"flex",gap:6,flexWrap:"wrap",maxWidth:1120,margin:"0 auto",padding:"4px 14px"}}>
 {bucharestDayKey(new Date()) <= "2026-12-31" && <Link className="kc-guide" href="/revelion-2027">🎉 Revelion 2027</Link>}
 {/^\d{4}-12-(0[1-9]|1\d|2[0-6])$/.test(bucharestDayKey(new Date())) && <Link className="kc-guide" href="/atelier-de-craciun">🎄 Atelier de Crăciun</Link>}
 {isWinterPromo(bucharestDayKey(new Date())) && <Link className="kc-guide" href={WINTER_PATH} title={WINTER_LABEL}>❄️ Vacanța de iarnă</Link>}
 <Link className="kc-guide" href="/calendar-familie">📅 Calendarul familiei</Link>
 </nav>
 <style>{`.kc-home .kc-guide{display:flex;align-items:center;justify-content:center;flex:1 1 145px;text-align:center;background:#f2efff;color:#49358c;font-size:13px;font-weight:800;min-height:44px;padding:5px;border-radius:12px}.kc-home .kc-guide[href="/revelion-2027"]{background:#493180;color:#ffe295}
.kc-home .kc-guide[href="/atelier-de-craciun"]{background:#dcf4e3;color:#175337}
.kc-home .kc-guide[href="/vacanta-de-iarna"]{background:#e0efff;color:#204e82}
.kc-home .kc-guide[href="/calendar-familie"]{background:#ffead4;color:#813c10}
.kc-home .kc-guide:hover{filter:brightness(.95)}`}</style>
 <TodayEvents/>
 <div style={{maxWidth:1120,margin:"0 auto",padding:"6px 14px"}}><Link href="/scoala/calendar">Calendar școlar: vacanțe și module →</Link></div>
 <BusolaKidsCity/>
 <section aria-label="Acces rapid KidsCity" style={{maxWidth:1120,margin:"0 auto",padding:"8px 14px 16px",color:"#253047"}}>
 <Link href="/evenimente-speciale" style={{display:"block",marginTop:12,padding:14,borderRadius:16,background:"#fff1e4",border:"1px solid #f1dfcf",color:"#253047",textDecoration:"none"}}><strong>🎄 Magia Crăciunului</strong><p style={{margin:"5px 0 0",fontSize:14}}>Descoperă evenimentele de sezon →</p></Link>
 </section>
 <section style={{maxWidth:1120,margin:"0 auto",padding:"0 14px 20px",color:"#253047"}}>
 <details id="categorii" style={{border:"1px solid #e5dcef",borderRadius:14,padding:14,background:"#fff",scrollMarginTop:170}}><summary style={{fontWeight:700,cursor:"pointer"}}>🔎 Explorează după categorie, vârstă sau localitate</summary><h3>Categorii</h3><div style={mini}>{categories.map(([label,slug])=><Link key={slug} className="filter-reset" href={"/activitati?category="+slug}>{label}</Link>)}</div><h3>Vârsta copilului</h3><div style={mini}>{ages.map((age,i)=><Link key={age} className="filter-reset" href={i===5?"/activitati":"/activitati?age="+encodeURIComponent(age)}>{age}</Link>)}</div><h3>Localitate</h3><div style={mini}>{places.map(place=><Link key={place} className="filter-reset" href={"/activitati?locality="+encodeURIComponent(place)}>{place}</Link>)}</div></details>
 <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:14}}><Link className="filter-reset" href="/furnizori">Furnizori</Link><Link className="filter-reset" id="furnizori" href="/pentru-furnizori">Devino partener</Link><Link className="filter-reset" id="cum-functioneaza" href="/despre-noi">Despre noi</Link></div>
 <p style={{fontSize:13,color:"#62596e",margin:"14px 0 0"}}>KidsCity este în perioada de testare. <Link href="/despre-noi">Află mai multe despre platformă.</Link></p>
 </section>
 <ThemeLinks/>
 <InstallKidsCity/>
 </main>;
}
