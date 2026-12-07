import Link from "next/link";
import LocalText from "@/components/local-text";
import BusolaKidsCity from "@/components/busola-kidscity";
import InstallKidsCity from "@/components/install-kidscity";
import TodayEvents from "@/components/today-events";
import HomeQuickActions from "@/components/home-quick-actions";
export const dynamic = "force-dynamic";
const cards=[
 {emoji:"🎨",title:"Cursuri și activități",detail:"Sport, artă, educație",href:"/activitati",color:"#ebe5ff"},
 {emoji:"🎬",title:"Evenimente și cinema",detail:"Calendar și proiecții",href:"/evenimente",color:"#fff0d5"},
 {emoji:"🛝",title:"Locuri de joacă",detail:"Joacă și aventură",href:"/locuri-de-joaca",color:"#e0f3e9"},
 {emoji:"🎒",title:"Școală",detail:"Vacanțe și resurse",href:"/scoala",color:"#e1edff"},
 {emoji:"🎁",title:"Activități gratuite",detail:"Bucurii fără costuri",href:"/gratuit",color:"#fce5f0"},
 {emoji:"🌳",title:"Weekend în familie",detail:"Excursii și destinații",href:"/weekend",color:"#dff2ed"},
 {emoji:"🎂",title:"Aniversări",detail:"Petreceri pentru copii",href:"/aniversari",color:"#ffe8df"},
 {emoji:"🩺",title:"Medici și sănătate",detail:"Pediatri și specialiști",href:"/sanatate",color:"#e0f3e9"},
 {emoji:"🌈",title:"Ghidul familiei",detail:"Idei practice pentru părinți",href:"/ghid-familie",color:"#eae4ff"}
];
const categories=[["Sport și mișcare","sport-miscare"],["Artă și creativitate","arta-creativitate"],["Educație și STEM","educatie-stem"],["Muzică","muzica"],["Limbi străine","limbi-straine"],["Natură și aventură","natura-aventura"],["Petreceri și evenimente","petreceri-evenimente"],["After-school și îngrijire","after-school-ingrijire"]];
const ages=["0–3 ani","4–6 ani","7–10 ani","11–14 ani","15–18 ani","Toate vârstele"];
const places=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda"];
const mini={display:"flex",gap:8,flexWrap:"wrap" as const,marginTop:10};
export default function Home(){
 return <main className="kc-home">
 <HomeQuickActions/>
 <TodayEvents/>
 <div style={{maxWidth:1120,margin:"0 auto",padding:"0 14px"}}><Link href="/scoala/calendar" style={{display:"block",padding:12,borderRadius:14,background:"#e7f5ec",color:"#253047",textDecoration:"none"}}><strong>📅 Calendarul familiei</strong><p style={{margin:"4px 0 0",fontSize:13}}>Vacanțe școlare, module și date importante →</p></Link></div>
 <BusolaKidsCity/>
 <section aria-label="Acces rapid KidsCity" style={{maxWidth:1120,margin:"0 auto",padding:"8px 14px 16px",color:"#253047"}}>
 <h2 style={{fontSize:"clamp(20px,4vw,28px)",margin:"0 0 12px"}}><LocalText>Explorează KidsCity</LocalText></h2>
 <nav aria-label="Secțiuni KidsCity" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:10}}>{cards.map(item=><Link key={item.href} href={item.href} style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5,minWidth:0,minHeight:90,padding:"12px 7px",borderRadius:16,background:item.color,border:"1px solid #25304712",color:"#253047",textDecoration:"none",textAlign:"center"}}><span aria-hidden="true" style={{fontSize:25,lineHeight:1.15}}>{item.emoji}</span><strong style={{fontSize:"clamp(13px,2.5vw,18px)",lineHeight:1.2,overflowWrap:"anywhere"}}><LocalText>{item.title}</LocalText></strong><small style={{fontSize:"clamp(11px,2vw,14px)",lineHeight:1.3,color:"#4c5263"}}><LocalText>{item.detail}</LocalText></small></Link>)}</nav>
 <Link href="/evenimente-speciale" style={{display:"block",marginTop:12,padding:14,borderRadius:16,background:"#fff1e4",border:"1px solid #f1dfcf",color:"#253047",textDecoration:"none"}}><strong>🎄 Magia Crăciunului</strong><p style={{margin:"5px 0 0",fontSize:14}}>Descoperă evenimentele de sezon →</p></Link>
 <Link href="/harta" style={{display:"block",marginTop:10,padding:14,borderRadius:16,background:"#fff",border:"1px solid #e5dcef",color:"#253047",textDecoration:"none"}}><strong>📍 Harta KidsCity</strong><p style={{margin:"5px 0 0",fontSize:14}}>Descoperă activități în apropiere →</p></Link>
 </section>
 <section style={{maxWidth:1120,margin:"0 auto",padding:"0 14px 20px",color:"#253047"}}>
 <details id="categorii" style={{border:"1px solid #e5dcef",borderRadius:14,padding:14,background:"#fff",scrollMarginTop:170}}><summary style={{fontWeight:700,cursor:"pointer"}}>🔎 Explorează după categorie, vârstă sau localitate</summary><h3>Categorii</h3><div style={mini}>{categories.map(([label,slug])=><Link key={slug} className="filter-reset" href={"/activitati?category="+slug}>{label}</Link>)}</div><h3>Vârsta copilului</h3><div style={mini}>{ages.map((age,i)=><Link key={age} className="filter-reset" href={i===5?"/activitati":"/activitati?age="+encodeURIComponent(age)}>{age}</Link>)}</div><h3>Localitate</h3><div style={mini}>{places.map(place=><Link key={place} className="filter-reset" href={"/activitati?locality="+encodeURIComponent(place)}>{place}</Link>)}</div></details>
 <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:14}}><Link className="filter-reset" href="/favorite">❤️ Favoritele mele</Link><Link className="filter-reset" href="/furnizori">Furnizori</Link><Link className="filter-reset" id="furnizori" href="/pentru-furnizori">Devino partener</Link><Link className="filter-reset" id="cum-functioneaza" href="/despre-noi">Despre noi</Link></div>
 <p style={{fontSize:13,color:"#62596e",margin:"14px 0 0"}}>KidsCity este în perioada de testare. <Link href="/despre-noi">Află mai multe despre platformă.</Link></p>
 </section>
 <InstallKidsCity/>
 </main>;
}
