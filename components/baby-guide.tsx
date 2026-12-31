"use client";
import {useState} from "react";
import Link from "next/link";
const ages=[
 ["0–5 luni","Concert pentru doi","Cântă încet un refren cunoscut și fă o pauză. Ascultă răspunsul celui mic înainte să continui."],
 ["6–11 luni","Unde sunt?","Acoperă-ți fața cu mâinile, apoi arată-te zâmbind. Lasă copilul să aleagă ritmul jocului."],
 ["12–23 luni","Imită animalul","Alegeți pe rând un animal dintr-o carte. Cum face? Cum se mișcă?"],
 ["2 ani","Vânătoare de culori","Alegeți o culoare și căutați trei obiecte din cameră care au acea culoare."],
 ["3 ani","Povestea pe rând","Începe o poveste cu un ursuleț. Lasă copilul să decidă unde merge și pe cine întâlnește."]
];
type Item={slug:string;name:string;title:string;min:number;max:number;city:string;price:string};
export default function BabyGuide({items,failed}:{items:Item[];failed:boolean}){
 const [month,setMonth]=useState("");const [town,setTown]=useState("");const [limit,setLimit]=useState(6); 
 const [query,setQuery]=useState("");
 const clean=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
 const matches=(a:Item,q:string)=>clean(a.title+" "+a.name).includes(clean(q));
 const n=Number(month);
 const eligible=items.filter(a=>month===""||(a.min<=n&&a.max>=n));
 const towns=Array.from(new Set(eligible.map(a=>a.city).filter(Boolean))).sort((a,b)=>a.localeCompare(b,"ro"));
 const pool=eligible.filter(a=>!town||a.city===town);
 const list=pool.filter(a=>matches(a,query)).sort((a,b)=>(a.max-a.min)-(b.max-b.min));
 const cards=list.filter((a,i)=>list.findIndex(b=>b.slug===a.slug)===i);
 const game=ages[n<6?0:n<12?1:n<24?2:n<36?3:4];
 return <section style={{maxWidth:1000,margin:"auto",padding:"18px 14px",color:"#272544"}}>
 <Link href="/">← Acasă</Link>
 <div style={{background:"#ffebdf",padding:18,borderRadius:24,margin:"12px 0"}}>
 <h1 style={{margin:0,fontSize:"clamp(26px,5vw,38px)"}}>🧸 KidsCity Baby</h1>
 <p>Idei pentru 0–3 ani în Timișoara și împrejurimi. Alege vârsta fără să introduci data nașterii.</p>
 <div className="party-panel" style={{margin:0,padding:12}}><div className="party-grid" style={{margin:0}}>
 <label>Vârsta copilului<select value={month} onChange={e=>{setMonth(e.target.value);setTown("");setLimit(6)}}><option value="">0–3 ani</option>
 {Array.from({length:48},(_,i)=><option key={i} value={i}>{i===0?"Sub o lună":i===1?"1 lună":i+" luni"}{i>0&&i%12===0?" ("+(i===12?"1 an":i/12+" ani")+")":""}</option>)}</select></label>
 <label>Localitate<select value={town} onChange={e=>{setTown(e.target.value);setLimit(6)}}><option value="">Toate</option>{towns.map(t=><option key={t}>{t}</option>)}</select></label>
 </div>
 <label>Caută o activitate sau un furnizor<input type="search" value={query} placeholder="Ex. înot, muzică, joacă" onChange={e=>{setQuery(e.target.value);setLimit(6)}}/></label>
 <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:10}}>
 {["Înot","Muzică","Dans","Joacă","Ateliere","Gimnastică"].filter(q=>pool.some(a=>matches(a,q))).map(q=><button type="button" className="party-chip" aria-pressed={query===q} key={q} onClick={()=>{setQuery(query===q?"":q);setLimit(6)}}>{query===q?"✓ ":""}{q}</button>)}
 {(month||town||query)&&<button type="button" className="party-chip" onClick={()=>{setQuery("");setTown("");setMonth("");setLimit(6)}}>Resetează filtrele</button>}
 </div></div></div>
 <nav className="party-nav">{[["#joaca","Jocuri acasă"],["/scoala/crese-gradinite","Creșe"],["/sanatate/medici","Medici"],["/gratuit","Gratuități"]].map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
 <h2 aria-live="polite">{failed?"Catalog indisponibil":"Activități locale · "+cards.length+(cards.length===1?" furnizor":" furnizori")}</h2>
 <p>{failed?"Încearcă din nou mai târziu.":!cards.length?"Nu avem încă rezultate pentru această selecție. Încearcă altă localitate sau jocurile de mai jos.":"Activitățile sunt grupate după furnizor. Confirmă grupa, accesul cu părintele și costul înainte de vizită."}</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,265px),1fr))",gap:12}}>
 {cards.slice(0,limit).map(a=><article key={a.slug} style={{padding:16,borderRadius:20,background:"#edf8f3",overflowWrap:"anywhere"}}>
 <strong>{a.city} · {a.min}–{a.max} luni</strong><h3>{a.title}</h3><p>{a.name}</p><p>{a.price||"Tarif de confirmat"}</p>{list.filter(v=>v.slug===a.slug).length>1&&<details style={{marginBottom:12}}><summary style={{cursor:"pointer"}}>Alte activități la acest furnizor</summary>{list.filter(v=>v.slug===a.slug&&v!==a).map((v,i)=><p key={i}>{v.title} · {v.city} · {v.min}–{v.max} luni · {v.price||"Tarif de confirmat"}</p>)}</details>}<Link className="party-secondary" href={"/furnizori/"+a.slug}>Detalii și contact →</Link></article>)}</div>
 {limit<cards.length&&<button style={{marginTop:12}} type="button" className="party-primary" onClick={()=>setLimit(limit+6)}>Mai multe activități</button>}
 <section id="joaca" style={{background:"#f2edff",borderRadius:22,padding:18,marginTop:20}}><h2>Jocuri acasă</h2>
 {(month===""?ages:[game]).map(([label,title,detail])=><article key={label}><h3>{label} · {title}</h3><p>{detail}</p></article>)}
 <Link href="/activitati-acasa">Vezi și alte idei →</Link></section></section>
}