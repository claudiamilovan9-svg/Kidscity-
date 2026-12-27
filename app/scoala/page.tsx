import { pageSeo } from "@/lib/seo";
import Link from "next/link";
import SchoolHub from "./SchoolHub";
import { WINTER_PATH } from "@/lib/winter-vacation";
export const metadata = pageSeo("/scoala");
export const dynamic = "force-dynamic";
const vacations=[{name:"Vacanța de toamnă",start:"2026-10-24",end:"2026-11-01",label:"24 octombrie – 1 noiembrie 2026"},{name:"Vacanța de iarnă",start:"2026-12-23",end:"2027-01-10",label:"23 decembrie 2026 – 10 ianuarie 2027"},{name:"Vacanța mobilă – Timiș",start:"2027-02-22",end:"2027-02-28",label:"22–28 februarie 2027"},{name:"Vacanța de primăvară",start:"2027-04-24",end:"2027-05-04",label:"24 aprilie – 4 mai 2027"},{name:"Vacanța de vară",start:"2027-06-19",end:"2027-09-05",label:"19 iunie – 5 septembrie 2027"}];
export default function SchoolPage(){
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Bucharest",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const vacation=vacations.find(v=>v.end>=today);
 const daysUntil=(date:string)=>Math.round((Date.parse(date)-Date.parse(today))/86400000);
 const inVacation=!!vacation&&today>=vacation.start;
 const moduleNumber=vacations.filter(v=>v.end<today).length+1;
 const returnDate=vacation?new Date(Date.parse(vacation.end)+86400000).toISOString().slice(0,10):null;
 return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"16px 14px 32px",color:"#253047"}}>
 <section style={{padding:"8px 2px 14px"}}><span className="eyebrow">CREȘTEM ȘI ÎNVĂȚĂM ÎMPREUNĂ</span><h1 style={{fontSize:"clamp(26px,5vw,42px)",margin:"8px 0"}}>🎒 KidsCity Școală</h1><p style={{margin:0}}>Tot ce ai nevoie pentru educația copilului.</p></section>
 {vacation&&<Link href="/scoala/calendar" style={{display:"block",background:"#e7f5ec",border:"1px solid #cee5d8",borderRadius:16,padding:"12px 14px",marginBottom:12,color:"#253047",textDecoration:"none"}}><small style={{fontWeight:700,color:"#276749"}}>{today>=vacation.start?"VACANȚA ÎN CURS":"URMĂTOAREA VACANȚĂ"}</small><h2 style={{fontSize:"clamp(17px,3vw,22px)",margin:"5px 0"}}>{vacation.name} →</h2><strong style={{fontSize:14}}>{vacation.label}</strong><p style={{margin:"6px 0 0",fontSize:14}}>{inVacation?(returnDate&&vacation.name!=="Vacanța de vară"?(daysUntil(returnDate)===1?"Cursurile se reiau mâine":"Cursurile se reiau peste "+daysUntil(returnDate)+" zile"):"Vacanță în curs"):(daysUntil(vacation.start)===1?"Mai este o zi până la vacanță":"Mai sunt "+daysUntil(vacation.start)+" zile până la vacanță")}</p>{!inVacation&&today>="2026-09-07"&&moduleNumber<=5&&<small>Modulul {moduleNumber}</small>}</Link>}
 {vacation?.name==="Vacanța de iarnă" && <Link href={WINTER_PATH} style={{display:"flex",alignItems:"center",gap:8,background:"#f0ebfc",borderRadius:12,padding:"10px 12px",color:"#49349a",textDecoration:"none",fontSize:14}}><span aria-hidden="true">❄️</span><div><strong>Vacanța de iarnă cu KidsCity</strong></div><b aria-hidden="true">→</b></Link>}
 <Link href="/scoala/crese-gradinite" className="party-cta" style={{margin:"12px 0"}}><span aria-hidden="true">🧸</span><div><strong>Creșe și grădinițe</strong><small>Caută după localitate și program. Vezi contactele și actele de înscriere.</small></div><b aria-hidden="true">→</b></Link>
 <Link href="/scoala/scoli-afterschool" className="party-cta"><span aria-hidden="true">🏫</span><div><strong>Școli și afterschool</strong><small>Circumscripții, înscrieri, adrese și programe după ore.</small></div><b aria-hidden="true">→</b></Link>
 <SchoolHub/>
 </main>;
}
