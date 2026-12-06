import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"KidsCity Școală – Calendar școlar și resurse educaționale",description:"Vacanțe școlare, programe, manuale digitale și fișe de lucru pentru copii.",alternates:{canonical:"https://kidscityapp.ro/scoala"}};
export const dynamic = "force-dynamic";
const vacations=[{name:"Vacanța de toamnă",start:"2026-10-24",end:"2026-11-01",label:"24 octombrie – 1 noiembrie 2026"},{name:"Vacanța de iarnă",start:"2026-12-23",end:"2027-01-10",label:"23 decembrie 2026 – 10 ianuarie 2027"},{name:"Vacanța mobilă – Timiș",start:"2027-02-22",end:"2027-02-28",label:"22–28 februarie 2027"},{name:"Vacanța de primăvară",start:"2027-04-24",end:"2027-05-04",label:"24 aprilie – 4 mai 2027"},{name:"Vacanța de vară",start:"2027-06-19",end:"2027-09-05",label:"19 iunie – 5 septembrie 2027"}];
const items=[
{id:"calendar-scolar",emoji:"📅",name:"Calendar școlar",detail:"Module și vacanțe",color:"#eae4ff",href:"/scoala/calendar"},
{id:"programa",emoji:"📚",name:"Programa școlară",detail:"Pe clase și materii",color:"#e1edff",href:"/scoala/programa"},
{id:"manuale",emoji:"📖",name:"Manuale digitale",detail:"Resurse oficiale",color:"#e0f3e9",href:"/scoala/manuale"},
{id:"fise",emoji:"✏️",name:"Fișe educaționale",detail:"Exerciții gratuite",color:"#fff0d5",href:"/scoala/fise"},
{id:"comper",emoji:"🧮",name:"COMPER – Matematică",detail:"Teste și bareme din anii trecuți",color:"#fff0d5",href:"/scoala/comper"},
{id:"gazeta",emoji:"📐",name:"Gazeta Matematică",detail:"Junior, teste și probleme",color:"#e1edff",href:"/scoala/gazeta-matematica"},
{id:"concursuri",emoji:"🏆",name:"Concursuri și olimpiade",detail:"Calendar și regulamente",color:"#fff0e3",href:"/ghid-familie/concursuri"},
{id:"tabere",emoji:"🏕️",name:"Tabere în vacanțe",detail:"Activități și înscrieri",color:"#dff2ed",href:"/ghid-familie/tabere"},
{id:"specialisti",emoji:"🧩",name:"Specialiști pentru copii",detail:"Sprijin educațional",color:"#fce5f0",href:"/ghid-familie/specialisti"},
{id:"activitati",emoji:"🎨",name:"Activități după școală",detail:"Cursuri și pasiuni",color:"#ebe5ff",href:"/activitati"}
];
export default function SchoolPage(){
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Bucharest",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const vacation=vacations.find(v=>v.end>=today);
 return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"16px 14px 32px",color:"#253047"}}>
 <section style={{padding:"8px 2px 14px"}}><span className="eyebrow">CREȘTEM ȘI ÎNVĂȚĂM ÎMPREUNĂ</span><h1 style={{fontSize:"clamp(26px,5vw,42px)",margin:"8px 0"}}>🎒 KidsCity Școală</h1><p style={{margin:0}}>Tot ce ai nevoie pentru educația copilului.</p></section>
 {vacation&&<Link href="/scoala/calendar" style={{display:"block",background:"#e7f5ec",border:"1px solid #cee5d8",borderRadius:16,padding:"12px 14px",marginBottom:12,color:"#253047",textDecoration:"none"}}><small style={{fontWeight:700,color:"#276749"}}>{today>=vacation.start?"VACANȚA ÎN CURS":"URMĂTOAREA VACANȚĂ"}</small><h2 style={{fontSize:"clamp(17px,3vw,22px)",margin:"5px 0"}}>{vacation.name} →</h2><strong style={{fontSize:14}}>{vacation.label}</strong></Link>}
 <nav aria-label="Resurse școlare" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:10}}>{items.map(item=><Link key={item.id} id={item.id} href={item.href} style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5,minWidth:0,minHeight:112,padding:"12px 7px",borderRadius:16,background:item.color,border:"1px solid #25304712",color:"#253047",textDecoration:"none",textAlign:"center",scrollMarginTop:170}}><span aria-hidden="true" style={{fontSize:30,lineHeight:1.15}}>{item.emoji}</span><strong style={{fontSize:"clamp(13px,2.5vw,18px)",lineHeight:1.2,overflowWrap:"anywhere"}}>{item.name}</strong><small style={{fontSize:"clamp(11px,2vw,14px)",lineHeight:1.3,color:"#4c5263"}}>{item.detail}</small></Link>)}</nav>
 </main>;
}
