import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/gratuit");
import ActivityDirectory from "@/components/activity-directory";
import EventsCalendar from "@/components/events-calendar";
import Link from "next/link";

const ideas = [
  { title:"Palatul Copiilor", tag:"Cursuri gratuite · cu înscriere", color:"#eee8ff",
    detail:"Muzică, dans sau activități tehnice? Alege cercul împreună cu copilul. Întreabă ce grupe mai au locuri și ce materiale trebuie să aduceți. Înscrierea în timpul anului depinde de locurile disponibile.",
    url:"https://www.palatul-copiilor-tm.ro/", action:"Vezi cercurile și înscrierile" },
  { title:"Baschet pe malul Begăi", tag:"Teren gratuit · în aer liber", color:"#e0f6ea",
    detail:"Luați o minge și încercați pe rând câte cinci aruncări la coș. Terenul public se află lângă baza Clubului Sportiv Școlar Bega.",
    url:"https://www.primariatm.ro/2026/04/30/teren-de-baschet", action:"Vezi detaliile Primăriei" },
  { title:"Muzeul Național al Banatului", tag:"Copii gratuit · adulți cu bilet", color:"#fff0d6",
    detail:"Căutați expozițiile de la Bastionul Theresia. Muzeul indică acces gratuit pentru copii. Verificați separat atelierele speciale și tariful adultului.",
    url:"https://mnab.ro/visit-us/", action:"Vezi programul și tarifele" }
];

export default function FreePage(){
  return <main className="listing-page">
    <section style={{maxWidth:1120,margin:"20px auto",padding:"0 16px"}}>
      <span className="eyebrow">TIMIȘOARA ȘI ÎMPREJURIMI</span>
      <h1>Activități gratuite pentru copii</h1>
      <nav aria-label="Scurtături pentru activități gratuite" style={{display:"flex",flexWrap:"wrap",gap:8}}>
        {[["#catalog-gratuit","Filtrează după vârstă"],["#calendar-evenimente","Evenimente gratuite"],["/oferte?tip=gratuit","Intrări cu condiții"]].map(([href,label])=>
          <Link key={href} href={href} style={{padding:"12px 15px",background:"#5438a4",color:"white",borderRadius:16,fontWeight:700}}>{label}</Link>)}
      </nav>
      <h2>3 idei în Timișoara</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,285px),1fr))",gap:14}}>
        {ideas.map(item=><article key={item.url} style={{background:item.color,borderRadius:20,padding:18,color:"#252443"}}>
          <strong>{item.tag}</strong>
          <h3 style={{margin:"10px 0",fontSize:22}}>{item.title}</h3>
          <p style={{lineHeight:1.55}}>{item.detail}</p>
          <a style={{color:"#49358c",fontWeight:800,textDecoration:"underline"}} href={item.url}>{item.action} ↗</a>
        </article>)}
      </div>
    </section>
    <div id="catalog-gratuit"><ActivityDirectory freeOnly/></div>
    <EventsCalendar lockedFree/>
  </main>
}
