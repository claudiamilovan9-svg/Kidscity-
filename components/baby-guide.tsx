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
 const n=Number(month);
 const eligible=items.filter(a=>month===""||(a.min<=n&&a.max>=n));
 const towns=Array.from(new Set(eligible.map(a=>a.city).filter(Boolean))).sort((a,b)=>a.localeCompare(b,"ro"));
 const list=eligible.filter(a=>!town||a.city===town).sort((a,b)=>(a.max-a.min)-(b.max-b.min));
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
 </div></div></div>
 <nav className="party-nav">{[["#joaca","Jocuri acasă"],["/scoala/crese-gradinite","Creșe"],["/sanatate/medici","Medici"],["/gratuit","Gratuități"]].map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</nav>
 <h2 aria-live="polite">{failed?"Catalog indisponibil":"Activități locale · "+cards.length+" furnizori"}</h2>
 <p>{failed?"Încearcă din nou mai târziu.":!cards.length?"Nu avem încă rezultate pentru această selecție. Încearcă altă localitate sau jocurile de mai jos.":"Câte un exemplu pentru fiecare furnizor cu interval de vârstă în catalog. Confirmă grupa, accesul cu părintele și costul înainte de vizită."}</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,265px),1fr))",gap:12}}>
 {cards.slice(0,limit).map(a=><article key={a.slug} style={{padding:16,borderRadius:20,background:"#edf8f3",overflowWrap:"anywhere"}}>
 <strong>{a.city} · {a.min}–{a.max} luni</strong><h3>{a.title}</h3><p>{a.name}</p><p>{a.price||"Tarif de confirmat"}</p><Link className="party-secondary" href={"/furnizori/"+a.slug}>Detalii și contact →</Link></article>)}</div>
 {limit<cards.length&&<button style={{marginTop:12}} type="button" className="party-primary" onClick={()=>setLimit(limit+6)}>Mai multe activități</button>}
 <section id="joaca" style={{background:"#f2edff",borderRadius:22,padding:18,marginTop:20}}><h2>Jocuri acasă</h2>
 {(month===""?ages:[game]).map(([label,title,detail])=><article key={label}><h3>{label} · {title}</h3><p>{detail}</p></article>)}
 <Link href="/activitati-acasa">Vezi și alte idei →</Link></section></section>
}