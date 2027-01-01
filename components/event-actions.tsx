"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {campPeriod} from "@/lib/event-period";

export type CalendarEvent = {
  id:string; title:string; category:string; starts_at:string; ends_at:string|null;
  locality:string; venue:string|null; source_url:string; description?:string|null;
};
export function AddToCalendar({event}:{event:CalendarEvent}) {
 const [error,setError]=useState("");
 const start=new Date(event.starts_at);
 const end=event.ends_at?new Date(event.ends_at):null;
 const valid=Number.isFinite(start.getTime());
 const validEnd=end&&Number.isFinite(end.getTime())&&end>start?end:null;
 const camp=campPeriod(event);
 const startStamp=camp?camp.start.replace(/-/g,""):null;
 const endStamp=camp?camp.endExclusive.replace(/-/g,""):null;
 const stamp=(d:Date)=>d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z");
 const escapeText=(s:string)=>s.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
 const fold=(line:string)=>{let out="",bytes=0;const encoder=new TextEncoder();for(const ch of line){const n=encoder.encode(ch).length;if(bytes+n>75){out+="\r\n ";bytes=1;}out+=ch;bytes+=n;}return out;};
 const location=[event.venue,event.locality].filter(Boolean).join(", ");
 const description=[event.description,event.source_url,"Descoperit pe https://kidscityapp.ro/evenimente",camp?"Orele de sosire și plecare se confirmă la organizator.":!validEnd?"Ora de final nu este comunicată.":""].filter(Boolean).join("\n");
 const download=()=>{try{const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//KidsCity//Planificatorul familiei//RO","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+escapeText(String(event.id))+"@kidscityapp.ro","DTSTAMP:"+stamp(new Date()),camp?"DTSTART;VALUE=DATE:"+startStamp:"DTSTART:"+stamp(start),...(camp?["DTEND;VALUE=DATE:"+endStamp]:validEnd?["DTEND:"+stamp(validEnd)]:[]),"SUMMARY:"+escapeText(event.title),"LOCATION:"+escapeText(location),"DESCRIPTION:"+escapeText(description),"END:VEVENT","END:VCALENDAR"];const url=URL.createObjectURL(new Blob([lines.map(fold).join("\r\n")+"\r\n"],{type:"text/calendar;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="kidscity-eveniment.ics";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);setError("");}catch{setError("Nu am putut pregăti fișierul de calendar.");}};
 if(!valid)return null;
 const google="https://calendar.google.com/calendar/render?"+new URLSearchParams({action:"TEMPLATE",text:event.title,dates:camp?startStamp+"/"+endStamp:stamp(start)+"/"+stamp(validEnd??start),location,details:description}).toString();
 return <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",marginTop:8}}><button type="button" className="filter-reset" onClick={download}>📅 Adaugă în calendar (.ics)</button><a href={google} target="_blank" rel="noopener noreferrer" style={{color:"#7257d8",fontWeight:700,fontSize:13}}>Google Calendar ↗</a>{error&&<span role="alert">{error}</span>}</div>;
}


const key="kidscity.saved-events.v1";
function read():CalendarEvent[]{
  const rows=JSON.parse(localStorage.getItem(key)??"[]");
  if(!Array.isArray(rows))throw Error();
  return rows.filter(e=>e && typeof e.id==="string" && typeof e.title==="string" && Number.isFinite(Date.parse(e.starts_at)));
}
function useSavedEvents(){
  const [events,setEvents]=useState<CalendarEvent[]>([]);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    function refresh(){
      try{setEvents(read());setFailed(false)}catch{setFailed(true)}
    }
    refresh();
    window.addEventListener("storage",refresh);
    window.addEventListener("kc-saved-events",refresh);
    return ()=>{
      window.removeEventListener("storage",refresh);
      window.removeEventListener("kc-saved-events",refresh);
    };
  },[]);
  function toggle(event:CalendarEvent){
    try{
      const current=read();
      const next=current.some(e=>e.id===event.id)?current.filter(e=>e.id!==event.id):[event,...current];
      localStorage.setItem(key,JSON.stringify(next));
      window.dispatchEvent(new Event("kc-saved-events"));
    }catch{setFailed(true)}
  }
  return {events,failed,toggle};
}
export function SaveEvent({event}:{event:CalendarEvent}){
  const {events,failed,toggle}=useSavedEvents();
  const saved=events.some(e=>e.id===event.id);
  return <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:10,marginTop:8}}>
    <button className="filter-reset" type="button" aria-pressed={saved} onClick={()=>toggle(event)}>{saved?"♥ Salvat pe dispozitiv":"♡ Salvează pe dispozitiv"}</button>
    {saved&&<Link className="text-link" href="/favorite">Vezi favoritele →</Link>}
    {failed&&<small role="alert">Salvarea locală nu este disponibilă.</small>}
  </div>;
}
export function SavedEvents(){
  const {events,toggle}=useSavedEvents();
  if(!events.length)return null;
  return <section style={{maxWidth:1120,margin:"16px auto",padding:"0 16px"}}>
    <h2>Evenimente salvate pe acest dispozitiv</h2>
    <p>Verifică programul actualizat în calendar înainte de plecare.</p>
    {events.map(e=><article key={e.id} style={{padding:14,marginBottom:10,border:"1px solid #ded5fa",borderRadius:14}}>
      <h3>{e.title}</h3>
      <p>{new Date(e.starts_at).toLocaleString("ro-RO",{timeZone:"Europe/Bucharest",dateStyle:"medium",timeStyle:"short"})} · {e.locality}</p>
      <Link className="text-link" href={"/evenimente?date="+new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Bucharest"}).format(new Date(e.starts_at))}>Vezi ziua în calendar →</Link>
      <button type="button" className="filter-reset" style={{marginLeft:8}} onClick={()=>toggle(e)}>Elimină din favorite</button>
    </article>)}
  </section>;
}
