import { pageSeo } from "@/lib/seo";
import Link from "next/link";
export const metadata = pageSeo("/ghid-familie");
const items=[{id:"acasa",emoji:"🎨",title:"Activități acasă",detail:"Jocuri și idei creative",color:"#e0f3e9"},{id:"bucatarie",emoji:"🍎",title:"Bucătăria KidsCity",detail:"Rețete pe vârste",color:"#fff0d5"},{id:"tabere",emoji:"🏕️",title:"Tabere și vacanțe",detail:"Activități și înscrieri",color:"#dff2ed"},{id:"ploaie",emoji:"🌧️",title:"Ce facem când plouă?",detail:"Idei la interior",color:"#e1edff"},{id:"specialisti",emoji:"🧩",title:"Specialiști pentru copii",detail:"Sprijin educațional",color:"#fce5f0"},{id:"locuri",emoji:"☕",title:"Locuri pentru familii",detail:"Restaurante și joacă",color:"#fff0d5"},{id:"concursuri",emoji:"🏆",title:"Concursuri și olimpiade",detail:"Calendar și regulamente",color:"#fff0e3"},{id:"fise",emoji:"✏️",title:"Fișe educaționale",detail:"Exerciții gratuite",color:"#eae4ff"}];

import { bucharestDayKey } from "@/lib/catalog-search";
import { isWinterPromo, WINTER_LABEL, WINTER_PATH } from "@/lib/winter-vacation";
export const dynamic="force-dynamic";
const groups=[
  {
    "icon": "👶",
    "title": "Naștere și alocație",
    "entries": [
      {
        "name": "Certificatul de naștere",
        "info": "Pentru un nou-născut, verifică ce acte pregătești și unde declari nașterea. Primăria indică un termen de 30 de zile și explică separat situațiile speciale.",
        "keywords": "nou nascut bebelus maternitate",
        "url": "https://servicii.primariatm.ro/inregistrare-nastere"
      },
      {
        "name": "Alocația de stat pentru copii",
        "info": "Primăria Timișoara primește dosarul. Pentru soluționarea cererii și plată, instituția responsabilă este AJPIS Timiș.",
        "keywords": "bani alocatii ajpis",
        "url": "https://servicii.primariatm.ro/familie-alocatie-stat-copil"
      }
    ]
  },
  {
    "icon": "🏡",
    "title": "Concediu și întoarcere la lucru",
    "entries": [
      {
        "name": "Indemnizația pentru creșterea copilului",
        "info": "Verifică perioada de venituri, documentele de la angajator și termenul de depunere în funcție de concediul de maternitate.",
        "keywords": "ccc concediu indemnizatie",
        "url": "https://servicii.primariatm.ro/indemnizatie-copil"
      },
      {
        "name": "Concediul celuilalt părinte",
        "info": "Dacă schimbați părintele care intră în concediu, verifică documentele pentru lunile celuilalt părinte.",
        "keywords": "tata mama indemnizatie ccc",
        "url": "https://servicii.primariatm.ro/indemnizatie-parinte2"
      },
      {
        "name": "Stimulent de inserție pentru un dosar nou",
        "info": "Începe aici dacă depui un dosar nou. Dacă primești deja indemnizație, vezi opțiunea de trecere la stimulent.",
        "keywords": "serviciu munca salariu",
        "url": "https://servicii.primariatm.ro/familie-supliment-insertie-stat-copil"
      },
      {
        "name": "De la indemnizație la stimulent",
        "info": "Revii la lucru și primești deja indemnizație? Consultă cererea de schimbare a dreptului.",
        "keywords": "revenire munca serviciu insertie ccc",
        "url": "https://servicii.primariatm.ro/indemnizatie-supliment-cerere"
      },
      {
        "name": "De la stimulent la indemnizație",
        "info": "Verifică actele pentru revenirea în concediul de creștere a copilului.",
        "keywords": "munca ccc insertie",
        "url": "https://servicii.primariatm.ro/supliment-cerere-indemnizatie"
      }
    ]
  },
  {
    "icon": "🤝",
    "title": "Studii, nașteri succesive și dizabilități",
    "entries": [
      {
        "name": "Indemnizație pentru eleve, studente și absolvente",
        "info": "Vezi ce adeverință de studii se cere pentru perioada de școlarizare.",
        "keywords": "facultate liceu",
        "url": "https://servicii.primariatm.ro/indemnizatie-copil-eleve-studente"
      },
      {
        "name": "Două nașteri în perioade care se suprapun",
        "info": "Verifică procedura de prelungire a indemnizației dacă se naște încă un copil în timpul concediului.",
        "keywords": "suprapunere sarcina ccc",
        "url": "https://servicii.primariatm.ro/indemnizatie-doua-nasteri"
      },
      {
        "name": "Îngrijirea copilului cu dizabilități între 3 și 7 ani",
        "info": "Consultă condițiile, documentele și pașii pentru solicitarea indemnizației de îngrijire.",
        "keywords": "handicap dizabilitate indemnizatie",
        "url": "https://servicii.primariatm.ro/indemnizatie-3-7-ani"
      },
      {
        "name": "Program redus pentru părinți",
        "info": "Verifică în ce condiții poți solicita sprijin pentru un program de patru ore când îngrijești un copil cu dizabilități.",
        "keywords": "handicap dizabilitate munca",
        "url": "https://servicii.primariatm.ro/indemnizatie-program-redus"
      }
    ]
  },
  {
    "icon": "🪪",
    "title": "Acte și călătorii",
    "entries": [
      {
        "name": "Pașaportul copilului",
        "info": "Vezi unde se află serviciul din Timiș, verifică programul și accesează programarea online din meniul Direcției Generale de Pașapoarte.",
        "keywords": "pasapoarte calatorii vacanta",
        "url": "https://pasapoarte.mai.gov.ro/serviciul-public-comunitar-de-pasapoarte-timis/"
      },
      {
        "name": "Acte de identitate și domiciliu",
        "info": "Alege serviciul pentru cartea de identitate, domiciliu sau reședință din lista Primăriei.",
        "keywords": "buletin flotant acte 14 ani",
        "url": "https://servicii.primariatm.ro/categorii/familie"
      }
    ]
  }
];
const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
export default async function FamilyGuide({searchParams}:{searchParams:Promise<{q?:string}>}){
 const {q}=await searchParams;
 const query=typeof q==="string"?q.trim().slice(0,80):"";
 const words=normalize(query).split(/\s+/);
 const matches=groups.map(g=>({...g,entries:g.entries.filter(e=>words.every(w=>normalize([g.title,e.name,e.info,e.keywords].join(" ")).includes(w)))})).filter(g=>g.entries.length);
 const total=matches.reduce((n,g)=>n+g.entries.length,0);
 return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"16px 14px 100px",color:"#253047"}}>
 <style>{`
 .fg a,.fg button{color:#51369d;font-weight:700}
 .fg a{display:inline-flex;align-items:center;min-height:44px}
 .fg details{margin:10px 0;background:white;border:1px solid #e6dff3;border-radius:16px}
 .fg summary{cursor:pointer;padding:16px;font-weight:750;color:#35265b;background:#f2effc;border-radius:16px}
 .fg article{padding:14px 16px 4px;border-top:1px solid #eee9fa}
 .fg h3,.fg p{margin:5px 0;line-height:1.45}
 .fg input,.fg button{font:inherit;border:1px solid #b6abd4;padding:12px;border-radius:12px}
 .fg button{background:#53349b;color:white;cursor:pointer}
 .fg input{min-width:0;flex:1}
 .fg :focus-visible{outline:3px solid #5b38ad;outline-offset:3px}
 `}</style>
 <h1 style={{fontSize:"clamp(26px,5vw,42px)",margin:"8px 0"}}>🌈 Ghidul familiei</h1>
 <div className="fg">
 <Link href="/scoala/crese-gradinite" className="party-cta" style={{margin:"12px 0"}}><span aria-hidden="true">🧸</span><div><strong>Creșe și grădinițe</strong><small>Caută după localitate și program. Vezi contactele și actele de înscriere.</small></div><b aria-hidden="true">→</b></Link>
 <a href="#idei">Activități, școală și timp liber ↓</a>
 <section id="servicii" style={{scrollMarginTop:185}}>
 <h2 style={{margin:"10px 0"}}>Acte și sprijin pentru părinți</h2>
 <p>Timișoara și Timiș · Alege situația ta pentru a ajunge la instituția potrivită.</p>
 <form key={query} method="get" action="/ghid-familie#servicii" role="search" style={{display:"flex",gap:8,margin:"14px 0"}}>
 <input aria-label="Caută în serviciile pentru părinți" name="q" type="search" maxLength={80} defaultValue={query} placeholder="Alocație, creștere copil, pașaport…"/>
 <button type="submit">Caută</button></form>
 {query&&<div role="status">{total?total===1?"Un rezultat":total+" rezultate":"Nu am găsit serviciul. Încearcă un singur cuvânt."} <Link href="/ghid-familie#servicii">Toate serviciile</Link></div>}
 {matches.map(g=><details key={g.title+query} open={!!query}>
 <summary><span aria-hidden="true">{g.icon}</span> {g.title} ({g.entries.length})</summary>
 {g.entries.map(e=><article key={e.url}><h3>{e.name}</h3><p>{e.info}</p><a href={e.url} aria-label={e.name+" – sursa oficială"} target="_blank" rel="noopener noreferrer">{e.url.includes("mai.gov.ro")?"Pașapoarte Timiș":"Primăria Timișoara"} ↗</a></article>)}
 </details>)}
 <small>Surse consultate la 27 decembrie 2026. Confirmă condițiile și termenele pe pagina instituției. Dacă locuiești în altă localitate, verifică unde se depune cererea la primăria ta.</small>
 </section></div>
 <h2 id="idei" style={{scrollMarginTop:185}}>Activități, școală și timp liber</h2>
 {isWinterPromo(bucharestDayKey(new Date()))&&<Link href={WINTER_PATH} className="party-cta"><span aria-hidden="true">❄️</span><div><strong>Vacanța de iarnă cu KidsCity</strong><small>{WINTER_LABEL}</small></div><b aria-hidden="true">→</b></Link>}
 <nav aria-label="Secțiuni ghid" style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:10}}>{items.map(item=><Link id={item.id} key={item.id} href={item.id==="acasa"?"/activitati-acasa":item.id==="bucatarie"?"/bucataria-kids":item.id==="fise"?"/scoala/fise":"/ghid-familie/"+item.id} style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5,minWidth:0,minHeight:112,padding:"12px 7px",borderRadius:16,background:item.color,border:"1px solid #25304712",color:"#253047",textDecoration:"none",textAlign:"center",scrollMarginTop:170}}><span aria-hidden="true" style={{fontSize:30,lineHeight:1.15}}>{item.emoji}</span><strong style={{fontSize:"clamp(13px,2.5vw,18px)",lineHeight:1.2,overflowWrap:"anywhere"}}>{item.title}</strong><small style={{fontSize:"clamp(11px,2vw,14px)",lineHeight:1.3,color:"#4c5263"}}>{item.detail}</small></Link>)}</nav><p style={{marginTop:20}}><a href="mailto:contact@kidscityapp.ro?subject=Propunere%20Ghidul%20familiei">Propune un loc sau o activitate →</a></p></main>;}
