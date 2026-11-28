"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const towns=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda","Chișoda","Moșnița Veche","Giarmata","Săcălaz"];
function interpret(q:string){
 let term=normalize(q).trim();
 const town=towns.find(t=>new RegExp("\\b"+normalize(t)+"\\b").test(term));
 if(town)term=term.replace(normalize(town),"");
 const age=term.match(/\b(\d{1,2})\s*ani?\b/);
 if(age)term=term.replace(age[0],"");
 const budget=term.match(/(?:sub|pana la|maxim)\s*(\d+)\s*(?:lei|ron)/);
 if(budget)term=term.replace(budget[0],"");
 const free=/\b(gratuit\w*|gratis|intrare libera)\b/.test(term);
 const period=/\bweekend\b/.test(term)?"weekend":/\bmaine\b/.test(term)?"tomorrow":/\b(astazi|azi)\b/.test(term)?"today":"";
 const travel=/\b(safari|capibara|capybara|ungaria|serbia|excursii|aquapark)\b/.test(term);
 const cinema=/\b(cinema|film|filme)\b/.test(term);
 term=term.replace(/\b(gratuit\w*|gratis|intrare libera|weekend|maine|astazi|azi|pentru|copilul|copil|copii|de|in|la|cu|unde|mergem|pot|merge|activitati|evenimente|ce|facem)\b/g," ").replace(/\b(innot|swimming)\b/g,"inot").replace(/\b(football|soccer)\b/g,"fotbal").replace(/\s+/g," ").trim();
 const p=new URLSearchParams();if(term)p.set("q",term);if(town)p.set("locality",town);if(age&&Number(age[1])<=18)p.set("exactAge",age[1]);if(budget)p.set("maxPrice",budget[1]);if(free)p.set("free","1");if(period)p.set("period",period);
 const suffix=p.toString()?"?"+p.toString():"";
 return {town,age:age?.[1],budget:budget?.[1],free,period,term,links:[{name:"Cursuri și activități",href:"/activitati"+suffix},{name:"Evenimente",href:"/evenimente"+suffix},{name:"Cinema",href:"/cinema-pentru-copii"+suffix},{name:"Weekend în familie",href:"/weekend"+suffix}].sort((a,b)=>Number(b.name===(travel?"Weekend în familie":cinema?"Cinema":period?"Evenimente":"Cursuri și activități"))-Number(a.name===(travel?"Weekend în familie":cinema?"Cinema":period?"Evenimente":"Cursuri și activități")))};
}
export default function BusolaKidsCity(){const [query,setQuery]=useState("");const [submitted,setSubmitted]=useState("");const result=interpret(submitted);return <section className="section" aria-labelledby="busola-title"><div style={{background:"#f5f2ff",borderRadius:24,padding:20}}><div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}><Image unoptimized src="/images/kidscity-compass.svg" alt="Busola KidsCity" width={88} height={76} style={{objectFit:"contain",flexShrink:0}}/><div style={{minWidth:0}}><span className="eyebrow" style={{fontSize:10}}>DESCOPERĂ LUMEA COPILULUI TĂU</span><h2 id="busola-title" style={{fontSize:"clamp(22px,5vw,32px)",margin:"4px 0"}}>Busola KidsCity</h2></div></div><form onSubmit={e=>{e.preventDefault();setSubmitted(query.trim());}}><label htmlFor="busola-query">Ce ai vrea să faceți?</label><div style={{display:"flex",flexWrap:"wrap",gap:8,margin:"10px 0"}}><input id="busola-query" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Înot, 5 ani, Dumbrăvița…" style={{flex:"1 1 100%",minWidth:0,padding:12,borderRadius:12,border:"1px solid #c9b9ec",font:"inherit"}}/><button className="button" type="submit" style={{width:"100%",justifyContent:"center",border:0,minHeight:44}}>Descoperă</button></div></form><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{["Înot 5 ani Dumbrăvița","Activități gratuite în weekend","Safari cu capibara în Ungaria"].map(q=><button key={q} type="button" className="filter-reset" style={{width:"auto",minHeight:36,padding:"7px 10px",fontSize:12,borderRadius:20}} onClick={()=>{setQuery(q);setSubmitted(q);}}>{q}</button>)}</div>{submitted&&<div aria-live="polite" style={{marginTop:16}}><p>Am identificat: {[result.term,result.town,result.age!==undefined?result.age+" ani":"",result.free?"Gratuit":"",result.budget?result.budget+" lei maxim":"",result.period==="weekend"?"Weekend":result.period==="today"?"Astăzi":result.period==="tomorrow"?"Mâine":""].filter(Boolean).join(" · ")||"Căutare generală"}</p><p>Alege secțiunea. Filtrele disponibile diferă în funcție de catalog.</p><div style={{display:"flex",flexWrap:"wrap",gap:10}}>{result.links.map(l=><Link className="button" key={l.name} href={l.href}>{l.name} →</Link>)}</div></div>}</div></section>;}
