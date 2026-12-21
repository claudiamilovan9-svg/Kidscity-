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
 {bucharestDayKey(new Date()) <= "2026-12-31" && <div style={{maxWidth:1120,margin:"auto",padding:"2px 14px 0"}}><Link href="/revelion-2027" style={{display:"block",padding:"16px 18px",borderRadius:18,background:"#322064",color:"white",marginTop:12,textDecoration:"none"}}><strong style={{color:"#ffde7a",fontSize:18}}>🎉 Revelion cu copiii 2027 →</strong><small style={{display:"block",color:"white"}}>31 decembrie în Timișoara · Bingo și petrecere acasă</small></Link></div>}
 <div style={{maxWidth:1120,margin:"0 auto",padding:"14px 14px 0"}}><Link href="/calendar-familie" className="party-cta" style={{margin:0,display:"flex",alignItems:"center",gap:14}}><span aria-hidden="true">📅</span><div style={{flex:1,minWidth:0}}><strong>Familia mea – Calendar comun</strong><small>Calendar, rutina copiilor, steluțe și recompense</small></div><b aria-hidden="true">→</b></Link></div>
 {/^\d{4}-12-(0[1-9]|1\d|2[0-6])$/.test(bucharestDayKey(new Date())) && <div style={{maxWidth:1120,margin:"auto",padding:"0 14px"}}><Link href="/atelier-de-craciun" style={{display:"flex",alignItems:"center",gap:12,background:"#e6f5ea",color:"#174b40",borderRadius:18,padding:16,marginTop:12,textDecoration:"none"}}><span aria-hidden="true" style={{fontSize:34}}>🎄</span><div style={{flex:1}}><strong style={{display:"block",fontSize:18}}>Atelier de Crăciun în familie</strong><small>Brăduți, Moși, oameni de zăpadă și masa festivă</small></div>→</Link></div>}
 {isWinterPromo(bucharestDayKey(new Date())) && <div style={{maxWidth:1120,margin:"0 auto",padding:"12px 14px 0"}}><Link href={WINTER_PATH} style={{display:"flex",gap:12,alignItems:"center",padding:"15px 16px",borderRadius:18,background:"#e9e9ff",border:"1px solid #dcd7f3",color:"#382d60",textDecoration:"none"}}><span aria-hidden="true" style={{fontSize:34}}>❄️</span><div style={{flex:1,minWidth:0}}><strong style={{display:"block",fontSize:18}}>Vacanța de iarnă cu KidsCity</strong><small style={{display:"block",marginTop:4}}>{WINTER_LABEL} · Idei pentru fiecare zi</small></div><b aria-hidden="true">→</b></Link></div>}
 <HomeQuickActions/>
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
