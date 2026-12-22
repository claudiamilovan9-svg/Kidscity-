"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {vacations} from "@/lib/school-vacations";

type Weather={temp:number;wind:number;code:string;wet:boolean;time:string};
export default function DailyPlan({today,night}:{today:string;night:boolean}){
 const [weather,setWeather]=useState<Weather|null>(null);
 useEffect(()=>{
  let active=true;
  const load=()=>fetch("/api/timisoara-weather").then(r=>r.json()).then(data=>{if(active)setWeather(data)}).catch(()=>{if(active)setWeather(null)});
  void load();
  const timer=setInterval(()=>void load(),900000);
  return ()=>{active=false;clearInterval(timer)};
 },[]);
 const w=weather&&Math.abs(Date.now()-Date.parse(weather.time))<3600000?weather:null;
 const wet=w&&(w.wet||/rain|sleet|snow|thunder/.test(w.code));
 const inside=night||!w||wet||w.temp<5||w.temp>30||w.wind>=10||w.code.includes("fog");
 const v=vacations.find(x=>today&&x.end>=today);
 const days=v?Math.round((Date.parse(v.start)-Date.parse(today))/86400000):0;
 const school=!v?"Calendar școlar":days>0?v.name+(days===1?" începe mâine":" în "+days+" zile"):v.name+" până pe "+new Date(v.end+"T12:00Z").toLocaleDateString("ro-RO",{day:"numeric",month:"long"});
 const label=w?(/thunder/.test(w.code)?"furtună":/snow/.test(w.code)?"ninsoare":/sleet/.test(w.code)?"lapoviță":wet?"ploaie":w.code.includes("fog")?"ceață":w.code.startsWith("clearsky")?"senin":w.code.includes("cloud")?"nori":""):"";
 return <div style={{marginBottom:16,marginTop:10}}>
  <div style={{background:inside?"#eeeaff":"#dff5e8",borderRadius:16,padding:14,color:"#302650"}}>
   <strong>{w?"Timișoara · "+w.temp+" °C"+(label?" · "+label:""):"Timișoara · Idei pentru familie"}</strong>
   <p style={{margin:"6px 0",fontSize:15}}>{night?"Pentru următoarea ieșire, alegeți un film sau o plimbare prin centrul orașului.":!w?"O idee pentru orice vreme: căutați trei culori în tablourile de la muzeu.":inside?"Mai bine la interior. Încercați o proiecție la MINA sau o oră de joacă la Energy Kids.":"Ieșiți la o plimbare în Parcul Copiilor Ion Creangă. Cine găsește primul trei forme diferite de frunze?"}</p>
   <Link style={{fontWeight:700,color:"#49358c"}} href={inside?"/locuri-de-joaca":"https://www.google.com/maps/search/?api=1&query=Parcul+Copiilor+Ion+Creanga+Timisoara"}>{inside?"Locuri de joacă →":"Vezi parcul pe hartă ↗"}</Link>
   {w&&<small style={{display:"block",marginTop:8}}>Prognoza orei curente · <a href="https://www.met.no/en">MET Norway</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small>}
  </div>
  <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:8,marginTop:8}}>
   <Link style={{background:"#daf4e5",padding:12,borderRadius:14,textAlign:"center",fontWeight:700,color:"#19583e"}} href="/evenimente?free=1">🎁 Gratuit</Link>
   <Link style={{background:"#ffe5ce",padding:12,borderRadius:14,textAlign:"center",fontWeight:700,color:"#753b18"}} href="/cinema-pentru-copii">🎬 Filme</Link>
   <Link style={{gridColumn:"1/-1",background:"#deedff",padding:12,borderRadius:14,fontWeight:700,color:"#214877"}} href="/scoala/calendar">🎒 {school} →</Link>
  </div>
 </div>
}
