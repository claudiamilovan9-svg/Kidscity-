"use client";
import LocalText from "@/components/local-text";
import { campPeriod } from "@/lib/event-period";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { bucharestDayKey, validDayKey, cleanCatalogTerm, catalogMatches, eventAgeMatch, eventWithinBudget, normalizeCatalog } from "@/lib/catalog-search";
import Link from "next/link";
import { cinemaScreenings } from "@/lib/cinema-screenings";
import { createClient } from "@supabase/supabase-js";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, ExternalLink, Search, X } from "lucide-react";

type EventItem = {
  id: string; title: string; organizer: string; locality: string; venue: string | null;
  category: string; starts_at: string; ends_at: string | null; age_label: string | null;
  price_label: string | null; description: string | null; source_url: string; ticket_url: string | null; verification_status?: string;
};
const zone = "Europe/Bucharest";
const dayKey = bucharestDayKey;
const localTime = (iso: string) => new Intl.DateTimeFormat("ro-RO", { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const eventTime = (event: EventItem) => campPeriod(event)?.label ?? localTime(event.starts_at);
// Unknown ending times remain visible until local midnight; explicit endings are authoritative.
const eventCurrent = (event:EventItem, now:number) => event.ends_at ? Date.parse(event.ends_at)>now : dayKey(new Date(event.starts_at))>=dayKey(new Date(now));
const eventOnDay = (event:EventItem,key:string) => {const first=dayKey(new Date(event.starts_at));const last=event.ends_at?dayKey(new Date(Date.parse(event.ends_at)-1)):first;return key>=first&&key<=last;};
const monthTitle = (year: number, month: number) => new Intl.DateTimeFormat("ro-RO", { month: "long", year: "numeric" }).format(new Date(Date.UTC(year, month, 1)));
const mondayOffset = (year: number, month: number) => (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7;


// Add only poster URLs for which KidsCity has permission to display the artwork.
const approvedPosters: Record<string, {url:string; credit:string}> = {};
function FilmPoster({title}:{title:string}) {
  const poster=approvedPosters[title];
  const [failed,setFailed]=useState(false);
  return <div style={{width:112,aspectRatio:"2 / 3",flexShrink:0,borderRadius:12,overflow:"hidden",background:"#eee9ff",display:"grid",placeItems:"center",color:"#5843a8"}}>
    {poster && !failed ? <img src={poster.url} alt={`Afiș ${title}`} title={poster.credit} loading="lazy" referrerPolicy="no-referrer" onError={()=>setFailed(true)} style={{width:"100%",height:"100%",objectFit:"contain"}}/> : <span style={{textAlign:"center",padding:10,fontWeight:700,fontSize:13}}>🎬<br/>Cinema KidsCity</span>}
  </div>;
}
function FilmCards({items}:{items:EventItem[]}) {
 const films=new Map<string,EventItem[]>();
 for(const event of items){const key=event.title.trim();films.set(key,[...(films.get(key)??[]),event]);}
 return <div style={{display:"grid",gap:14}}>{Array.from(films,([title,screenings])=>{
 const venues=new Map<string,EventItem[]>();
 for(const event of screenings){const key=event.venue??event.organizer;venues.set(key,[...(venues.get(key)??[]),event]);}
 return <article key={title} style={{background:"white",border:"1px solid #e9e3ed",borderRadius:17,padding:16}}>
 <div style={{display:"flex",gap:16,alignItems:"flex-start"}}><FilmPoster title={title}/><div style={{minWidth:0}}><h3 style={{margin:"4px 0 8px"}}>{title}</h3><p>{Array.from(new Set(screenings.map(e=>e.age_label).filter(Boolean))).join(" · ")}</p>{approvedPosters[title]&&<small>{approvedPosters[title].credit}</small>}</div></div>
 {Array.from(venues,([venue,shows])=><section key={venue} style={{borderTop:"1px solid #eee9ff",marginTop:14,paddingTop:12}}><strong>{venue}</strong><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:8}}>{shows.map(e=><div key={e.id} id={"event-"+e.id} style={{scrollMarginTop:180}}><a href={e.ticket_url??e.source_url} target="_blank" rel="noopener noreferrer" style={{background:"#f5f2ff",color:"#5843a8",borderRadius:9,padding:"8px 10px",fontSize:13,fontWeight:700}}>{localTime(e.starts_at)} · {e.description?.split(" · Program")[0]??"Verifică versiunea"}</a><AddToCalendar event={e}/></div>)}</div><a href={shows[0].ticket_url??shows[0].source_url} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",marginTop:10,color:"#5843a8",fontWeight:700}}><LocalText>Vezi bilete ↗</LocalText></a></section>)}
 </article>})}</div>;
}

function AddToCalendar({event}:{event:EventItem}) {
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

function ShareEvent({event}:{event:EventItem}) {
 const shareText = `${event.title}\n${campPeriod(event)?.label ?? new Intl.DateTimeFormat("ro-RO",{timeZone:zone,dateStyle:"medium",timeStyle:"short"}).format(new Date(event.starts_at))}\n${event.venue??""} · ${event.locality}\n${event.source_url}\nDescoperit pe https://kidscityapp.ro/evenimente`;
 return <a href={"https://wa.me/?text="+encodeURIComponent(shareText)} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",margin:"8px 0 0 12px",color:"#276749",fontWeight:700}}><LocalText>Distribuie pe WhatsApp</LocalText></a>;
}

// Categories are consolidated without changing the source labels or event records.
const eventCategories = ["Ateliere", "Spectacole", "Cinema", "Concerte", "Crăciun", "Tabere", "Sport și mișcare", "Târguri și festivaluri", "Alte evenimente"] as const;
function eventCategory(value: string, title = "") {
  const label = normalizeCatalog(value);
  if (/tabar|taber/.test(label) || /\btab(?:ar|er)/.test(normalizeCatalog(title))) return "Tabere";
  if (/craciun|christmas/.test(label)) return "Crăciun";
  if (/cinema|film/.test(label)) return "Cinema";
  if (/atelier|workshop/.test(label)) return "Ateliere";
  if (/spectacol|teatru|opera|dans/.test(label)) return "Spectacole";
  if (/concert|muzic/.test(label)) return "Concerte";
  if (/sport|miscare/.test(label)) return "Sport și mișcare";
  if (/targ|festival/.test(label)) return "Târguri și festivaluri";
  return "Alte evenimente";
}
function explicitEventSpace(event: EventItem) {
  const text = normalizeCatalog([event.title, event.venue, event.description].filter(Boolean).join(" "));
  const indoor = /\b(indoor|la interior|in interior|spatiu inchis)\b/.test(text);
  const outdoor = /\b(outdoor|in aer liber|la exterior|in exterior)\b/.test(text);
  return {indoor, outdoor};
}
// Match only published prices. Amounts for children/adults or ticket options
// are displayed exactly as listed; this is not an estimate for the whole family.
function lowestPublishedPrice(label: string): number | null {
  const text = normalizeCatalog(label).trim();
  if (/^(gratuit[ae]?|intrare libera|acces liber|0\s*(lei|ron))\b/.test(text)) return 0;
  const amounts: number[] = [];
  for (const part of text.split(";")) {
    // Do not use date-limited discounts as the normal advertised fare.
    if (/\bpana pe\b|early bird|reducere pana/.test(part)) continue;
    for (const match of part.matchAll(/(\d+(?:[.,]\d+)?)(?:\s*[–—\/-]\s*(\d+(?:[.,]\d+)?))?\s*(?:lei|ron)\b/g)) {
      amounts.push(Number(match[1].replace(",", ".")));
      if (match[2]) amounts.push(Number(match[2].replace(",", ".")));
    }
  }
  return amounts.length ? Math.min(...amounts) : null;
}
function knownAgeMatch(label: string, age: number): "yes" | "no" | "unknown" {
  if (/confirm|verific|neprecizat/i.test(normalizeCatalog(label))) return "unknown";
  if (/copii si adulti/.test(normalizeCatalog(label))) return "yes";
  // "Sub 1 an" covers 0–11 months, not only the day of birth.
  if (age === 0) {
    const months = normalizeCatalog(label).match(/\b(\d+)\s*[-–—]\s*(\d+)\s*luni\b/);
    if (months) return Number(months[1]) <= 11 ? "yes" : "no";
  }
  return eventAgeMatch(label, age);
}
type EventGroup = { key: string; items: EventItem[] };
function skiEvent(event: EventItem) {
  return /\b(?:ski|schi)(?:uri(?:le|lor)?|ul(?:ui)?|at(?:ul)?|or(?:i|ilor)?|camp|school)?\b/.test(normalizeCatalog(event.title + " " + event.category));
}
function cityFirst(a: EventGroup, b: EventGroup) {
  return Number(skiEvent(a.items[0])) - Number(skiEvent(b.items[0]));
}
function groupEventSessions(items: EventItem[]): EventGroup[] {
  const groups = new Map<string, EventItem[]>();
  for (const event of items) {
    const normalize = (value:string) => normalizeCatalog(value).trim().replace(/\s+/g," ");
    const locality=normalize(event.locality);
    const organizer=normalize(event.organizer);
    // Same provider with/without the locality suffix (e.g. MINA / MINA Timișoara).
    // Title and venue must also match, so events in different places stay separate.
    const organizerKey=locality&&organizer.endsWith(" "+locality)?organizer.slice(0,-locality.length-1):organizer;
    const key = JSON.stringify([normalize(event.title),organizerKey,locality,normalize(event.venue??"")]);
    const group = groups.get(key);
    if (group) group.push(event); else groups.set(key,[event]);
  }
  return Array.from(groups, ([key,items]) => ({key,items}));
}
// Real, explicitly attributed venue/archive photos only. Do not assign a generic photo to an unrelated event.
type EventPhotoData={url:string;source:string;alt:string;label:string;author:string;license:string;licenseUrl:string};
const eventPhotos:Record<string,EventPhotoData>={
  "christmas": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Victory_Square_Christmas_festival_in_Timi%C8%99oara_at_night.jpg/960px-Victory_Square_Christmas_festival_in_Timi%C8%99oara_at_night.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Victory_Square_Christmas_festival_in_Timi%C8%99oara_at_night.jpg",
    "alt": "Târgul de Crăciun din Piața Victoriei, 2025",
    "label": "Arhivă 2025",
    "author": "Ale Eyestar",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "opera": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Timisoara_-_Romanian_National_Opera%2C_Timi%C8%99oara.jpg/960px-Timisoara_-_Romanian_National_Opera%2C_Timi%C8%99oara.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Timisoara_-_Romanian_National_Opera%2C_Timi%C8%99oara.jpg",
    "alt": "Opera Națională Română Timișoara",
    "label": "Foto locație",
    "author": "Chainwit.",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "baroc": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Timisoara%2C_Palatul_Baroc.jpg/960px-Timisoara%2C_Palatul_Baroc.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Timisoara%2C_Palatul_Baroc.jpg",
    "alt": "Palatul Baroc, Muzeul de Artă",
    "label": "Foto locație",
    "author": "Turbojet",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "bastion": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Bastion_Maria_Theresa_Timisoara.jpg/960px-Bastion_Maria_Theresa_Timisoara.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bastion_Maria_Theresa_Timisoara.jpg",
    "alt": "Bastionul Maria Theresia",
    "label": "Foto locație",
    "author": "Ervin Boer",
    "license": "CC BY-SA 3.0 RO",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/ro/"
  },
  "iulius": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Iulius_Town_Timi%C8%99oara_at_night%2C_September_2019_1.jpg/960px-Iulius_Town_Timi%C8%99oara_at_night%2C_September_2019_1.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Iulius_Town_Timi%C8%99oara_at_night%2C_September_2019_1.jpg",
    "alt": "Iulius Town Timișoara",
    "label": "Foto locație",
    "author": "Keizers",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "park": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/ROM_Timi%C8%99oara%2C_Parcul_Central_0001.jpg/960px-ROM_Timi%C8%99oara%2C_Parcul_Central_0001.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:ROM_Timi%C8%99oara%2C_Parcul_Central_0001.jpg",
    "alt": "Parcul Central Timișoara",
    "label": "Foto locație",
    "author": "-wuppertaler",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
  },
  "mall": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Iulius_Mall_1788_%28Edited%29.jpg/960px-Iulius_Mall_1788_%28Edited%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Iulius_Mall_1788_%28Edited%29.jpg",
    "alt": "Interior Iulius Mall Timișoara",
    "label": "Foto locație",
    "author": "Alexandru M.",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "animus": {
    "url": "/images/playgrounds/animus-led-arena.webp",
    "source": "https://animusarena.ro/",
    "alt": "ANIMUS Arena, spațiu cu podea LED",
    "label": "Foto locație",
    "author": "ANIMUS Arena",
    "license": "",
    "licenseUrl": ""
  }
};
function photoForEvent(event:EventItem):EventPhotoData|undefined {
  const town=normalizeCatalog(event.locality), organizer=normalizeCatalog(event.organizer), venue=normalizeCatalog(event.venue??""),title=normalizeCatalog(event.title);
  if(town.trim()!=="timisoara")return;
  if(organizer.includes("animus arena")&&title.includes("animus arena"))return eventPhotos.animus;
  if(organizer.includes("opera nationala romana")&&venue.includes("opera nationala"))return eventPhotos.opera;
  if(venue.includes("bastionul maria")&&organizer.includes("muzeul interactiv al copiilor"))return eventPhotos.bastion;
  if(venue.includes("palatul baroc")&&organizer.includes("muzeul national de arta"))return eventPhotos.baroc;
  if(organizer.includes("iulius town")&&venue.includes("atrium"))return eventPhotos.mall;
  if(organizer.includes("iulius town")&&(venue.includes("iulius gardens")||venue.includes("family plaza")))return eventPhotos.iulius;
  if((organizer.includes("targul de craciun")||organizer.includes("casa de cultura"))&&venue.includes("piata victoriei"))return eventPhotos.christmas;
  if(organizer.includes("targul de craciun")&&venue.includes("parcul central"))return eventPhotos.park;
}
function EventPhoto({photo}:{photo:EventPhotoData}) {
  const [failed,setFailed]=useState(false);
  if(failed)return null;
  const linkStyle={color:"#67549e",textDecoration:"underline"};
  return <figure style={{width:"clamp(100px, 30%, 164px)",flexShrink:0,margin:0,minWidth:0}}>
    <a href={photo.source} target="_blank" rel="noopener noreferrer" aria-label={"Sursa fotografiei: "+photo.alt}>
      <img src={photo.url} alt={photo.alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)} width={164} height={118} style={{width:"100%",height:"auto",aspectRatio:"4 / 3",objectFit:"cover",borderRadius:10,display:"block",background:"#f1edf9"}}/>
    </a>
    <figcaption style={{fontSize:11,lineHeight:1.35,color:"#60556b",marginTop:4,overflowWrap:"anywhere"}}>
      {photo.label} · <a href={photo.source} target="_blank" rel="noopener noreferrer" style={linkStyle}>{photo.author}</a>{photo.license&&<> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>{photo.license}</a></>}
    </figcaption>
  </figure>;
}

const eventDateText = (iso: string) => new Intl.DateTimeFormat("ro-RO", { timeZone: zone, weekday: "short", day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
function GroupedEventCard({group,focusEvent=""}:{group:EventGroup;focusEvent?:string}) {
  const {items} = group;
  const [activeId,setActiveId] = useState(()=>items.some(event=>event.id===focusEvent)?focusEvent:items[0].id);
  const [expanded,setExpanded] = useState(false);
  useEffect(()=>{if(focusEvent&&items.some(event=>event.id===focusEvent))setActiveId(focusEvent);},[focusEvent,items]);
  const active=items.find(event=>event.id===activeId) ?? items[0];
  const multiple=items.length>1;
  const dates=new Map<string,EventItem[]>();
  for(const event of items) {
    const date=dayKey(new Date(event.starts_at));
    const sessions=dates.get(date);
    if(sessions)sessions.push(event);else dates.set(date,[event]);
  }
  const days=Array.from(dates);
  const activeDay=dayKey(new Date(active.starts_at));
  const shown=expanded?days:days.filter(([date],i)=>i<3||date===activeDay);
  const hasPending=items.some(event=>event.verification_status==="pending");
  const focusInside=items.some(event=>event.id===focusEvent);
  const photo=photoForEvent(active);
  return <article id={multiple?undefined:"event-"+active.id} style={{background:"white",border:focusInside?"2px solid #7356d5":"1px solid #e9e3ed",scrollMarginTop:180,borderRadius:17,padding:17,minWidth:0}}>
    <div style={{display:"flex",alignItems:"flex-start",gap:12}}><div style={{flex:1,minWidth:0}}>
    <span style={{color:"#7557d5",fontWeight:700,fontSize:14}}>{multiple?active.category:(campPeriod(active)?.label ?? eventDateText(active.starts_at)+" · "+localTime(active.starts_at))+" · "+active.category}</span>
    <h3 style={{margin:"6px 0 8px",overflowWrap:"anywhere"}}>{items[0].title}</h3>
    <p style={{margin:"5px 0"}}>{active.organizer}</p>
    <p style={{display:"flex",alignItems:"flex-start",gap:6,margin:"7px 0"}}><MapPin size={16} style={{flexShrink:0,marginTop:3}}/>{[active.venue,active.locality].filter(Boolean).join(", ")}</p>
    </div>{photo&&<EventPhoto key={photo.url} photo={photo}/>}</div>
    {multiple&&<div style={{margin:"13px 0",padding:12,borderRadius:12,background:"#f8f5ff"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:8,flexWrap:"wrap",marginBottom:8}}>
        <strong>{items.some(event=>campPeriod(event))?"Alege perioada":"Alege data și ora"}</strong><span style={{color:"#63577d",fontSize:13}}>{items.length} programări · {days.length} {days.length===1?"zi":"zile"}</span>
      </div>
      {shown.map(([date,sessions])=><div key={date} style={{marginTop:8}}>
        <span style={{display:"block",fontWeight:700,fontSize:14,marginBottom:5}}>{eventDateText(sessions[0].starts_at)}</span>
        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
          {sessions.map(event=><button id={"event-"+event.id} key={event.id} type="button" aria-label={(campPeriod(event)?.label ?? eventDateText(event.starts_at)+" ora "+localTime(event.starts_at))+(event.verification_status==="pending"?", program de confirmat":"")} aria-pressed={active.id===event.id} onClick={()=>setActiveId(event.id)} style={{minHeight:38,padding:"7px 11px",border:"1px solid #d8cbed",borderRadius:9,background:active.id===event.id?"#7356d5":"white",color:active.id===event.id?"white":"#493799",fontWeight:700,fontSize:14,cursor:"pointer",scrollMarginTop:180}}>{eventTime(event)}{event.verification_status==="pending"?" *":""}</button>)}
        </div>
      </div>)}
      {days.length>shown.length&&<button type="button" onClick={()=>setExpanded(true)} style={{marginTop:10,minHeight:40,border:0,borderRadius:8,padding:"7px 10px",color:"#5843a8",background:"white",fontWeight:700,cursor:"pointer"}}>Vezi toate cele {days.length} date</button>}
      {expanded&&days.length>3&&<button type="button" onClick={()=>setExpanded(false)} style={{marginTop:10,minHeight:40,border:0,borderRadius:8,padding:"7px 10px",color:"#5843a8",background:"white",fontWeight:700,cursor:"pointer"}}>Arată mai puține date</button>}
      {hasPending&&<p style={{fontSize:13,color:"#925800",margin:"8px 0 0"}}>* Program de confirmat la organizator.</p>}
    </div>}
    {multiple&&<p style={{fontWeight:700,color:"#493799",margin:"7px 0"}}>Programarea aleasă: {campPeriod(active)?.label ?? eventDateText(active.starts_at)+", "+localTime(active.starts_at)}</p>}
    {active.verification_status==="pending"&&<p style={{fontWeight:700,color:"#925800",margin:"6px 0"}}>Program de confirmat la organizator</p>}
    <p style={{margin:"6px 0"}}>{active.age_label||"Vârsta neprecizată"} · {active.price_label||"Tarif neprecizat"}</p>
    {active.description&&<p>{active.description}</p>}
    {active.ticket_url&&<a href={active.ticket_url} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",background:"#7356d5",color:"white",padding:"9px 12px",borderRadius:10,fontWeight:700,marginRight:12}}>Bilete / rezervare ↗</a>}
    <a href={active.source_url} target="_blank" rel="noopener noreferrer" style={{color:"#7356d5",fontWeight:700,display:"inline-flex",alignItems:"center",gap:5}}>Verifică la organizator <ExternalLink size={15}/></a>
    <ShareEvent event={active}/><AddToCalendar key={active.id} event={active}/>
  </article>;
}

const eventFilterSelect: CSSProperties={width:"100%",minWidth:0,minHeight:44,padding:"8px 10px",border:"1px solid #dcd2ef",borderRadius:10,background:"white",color:"#28324b",fontSize:16};
export default function EventsCalendar({ compact = false, cinemaOnly = false, christmasOnly = false, lockedFree = false, streamlined = false }: { compact?: boolean; cinemaOnly?: boolean; christmasOnly?: boolean; lockedFree?: boolean; streamlined?: boolean }) {
  const [clock,setClock]=useState(()=>Date.now());
  const today=dayKey(new Date(clock));
  useEffect(()=>{const timer=setInterval(()=>setClock(Date.now()),60000);return()=>clearInterval(timer);},[]);
  const [selected, setSelected] = useState(christmasOnly && today < `${today.slice(0,4)}-12-01` ? `${today.slice(0,4)}-12-01` : today);
  const [year, setYear] = useState(Number(today.slice(0, 4)));
  const [month, setMonth] = useState(christmasOnly ? 11 : Number(today.slice(5, 7)) - 1);
  const [smartQuery,setSmartQuery]=useState("");
  const [eventSearch,setEventSearch]=useState("");
  const [searchAllDates,setSearchAllDates]=useState(true);
  const [futureEvents,setFutureEvents]=useState<EventItem[] | null>(null);
  const [searchError,setSearchError]=useState("");
  const [ageFilter,setAgeFilter]=useState("");
  const [includeUnknownAge,setIncludeUnknownAge]=useState(false);
  const [budgetFilter,setBudgetFilter]=useState("");
  const [categoryFilter,setCategoryFilter]=useState("");
  const [spaceFilter,setSpaceFilter]=useState("");
  const detailedFilters=Boolean(eventSearch.trim()||smartQuery||ageFilter||budgetFilter||categoryFilter||spaceFilter);
  const searchingAll = streamlined && searchAllDates && detailedFilters;
  const [focusEvent,setFocusEvent]=useState("");
  const focusedEvent=useRef("");
  const directTodayScrolled=useRef(false);
  const [locality, setLocality] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);
  const [weekendOnly, setWeekendOnly] = useState(false);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true); setError("");
      try {
        const client = createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co", "sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r", { auth: { persistSession: false, autoRefreshToken: false } });
        const start = new Date(Date.UTC(year, month, 1) - 2 * 86400000).toISOString();
        const end = new Date(Date.UTC(year, month + 1, 3)).toISOString();
        const result = await client.from("kidscity_events")
          .select("id,title,organizer,locality,venue,category,starts_at,ends_at,age_label,price_label,description,source_url,ticket_url,verification_status")
          .in("verification_status", ["verified","pending"]).or(`starts_at.gte.${start},ends_at.gt.${start}`).lt("starts_at", end)
          .order("starts_at", { ascending: true });
        if (result.error) throw result.error;
        if (mounted) setEvents((result.data ?? []) as EventItem[]);
      } catch (cause) {
        if (mounted) setError(cause instanceof Error ? cause.message : "Nu am putut încărca evenimentele.");
      } finally { if (mounted) setLoading(false); }
    }
    load();
    return () => { mounted = false; };
  }, [year, month]);
  // Search across all upcoming dates, not only the month displayed in the calendar.
  useEffect(() => {
    if (!searchingAll) return;
    let mounted = true;
    async function loadFutureEvents() {
      setFutureEvents(null); setSearchError("");
      try {
        const client = createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co", "sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r", { auth: { persistSession: false, autoRefreshToken: false } });
        const start = new Date(Date.parse(today + "T00:00:00Z") - 86400000).toISOString();
        const items: EventItem[] = [];
        const pageSize = 500;
        for (let offset = 0; mounted; offset += pageSize) {
          const result = await client.from("kidscity_events")
            .select("id,title,organizer,locality,venue,category,starts_at,ends_at,age_label,price_label,description,source_url,ticket_url,verification_status")
            .in("verification_status", ["verified","pending"]).or(`starts_at.gte.${start},ends_at.gt.${start}`)
            .order("starts_at", { ascending: true }).order("id", { ascending: true })
            .range(offset, offset + pageSize - 1);
          if (result.error) throw result.error;
          const batch = (result.data ?? []) as EventItem[];
          items.push(...batch);
          if (batch.length < pageSize) break;
        }
        if (mounted) setFutureEvents(items.filter(event => eventCurrent(event,Date.now())));
      } catch {
        if (mounted) setSearchError("Nu am putut încărca evenimentele viitoare. Încearcă din nou.");
      }
    }
    loadFutureEvents();
    return () => { mounted = false; };
  }, [searchingAll, today]);
  useEffect(()=>{
    if(compact || christmasOnly || lockedFree)return;
    const p=new URLSearchParams(window.location.search);
    setSmartQuery(cleanCatalogTerm(p.get("q")??""));
    setLocality(p.get("locality")??"");
    setFreeOnly(p.get("free")==="1");
    const age=p.get("exactAge"),budget=p.get("maxPrice");
    setAgeFilter(age&&/^\d{1,2}$/.test(age)&&Number(age)<=18?age:"");
    if(age)setIncludeUnknownAge(true);
    setBudgetFilter(budget&&/^\d+(?:\.\d+)?$/.test(budget)?budget:"");
    const eventId=p.get("event");if(eventId)setFocusEvent(eventId);
    const date=p.get("date");
    if(validDayKey(date)){setSearchAllDates(false);setSelected(date);setYear(Number(date.slice(0,4)));setMonth(Number(date.slice(5,7))-1);return;}
    const period=p.get("period");const d=new Date(today+"T12:00:00Z");
    if(period==="tomorrow")d.setUTCDate(d.getUTCDate()+1);
    if(period==="weekend"){const w=d.getUTCDay();d.setUTCDate(d.getUTCDate()+(w===0?-1:(6-w+7)%7));setWeekendOnly(true);}
    if(period==="tomorrow"||period==="weekend"||period==="today"){setSearchAllDates(false);const k=dayKey(d);setSelected(k);setYear(Number(k.slice(0,4)));setMonth(Number(k.slice(5,7))-1);}
  },[compact,christmasOnly,lockedFree,today]);
  const visible = useMemo(() => {
    const combined: EventItem[] = searchingAll ? futureEvents ?? [] : cinemaOnly ? [...events, ...cinemaScreenings] : events;
    const normalizeSearch = (value: string) => normalizeCatalog(value).replace(/[^\p{L}\p{N}]+/gu, " ");
    const manualWords = normalizeSearch(eventSearch).trim().split(/\s+/).filter(Boolean);
    const seen = new Set<string>();
    return combined.filter(event => {
      if (!eventCurrent(event,clock)) return false;
      if (christmasOnly && !/craciun|christmas|mos nicolae|sfantul nicolae|grinch|polar express|noelle|colind|poveste de iarna|bradutul|spargatorul de nuci|nuielusa|advent/i.test(`${event.title} ${event.category} ${event.description ?? ""} ${event.source_url}`.replace(/[-_]/g, " ").normalize("NFD").replace(/[\u0300-\u036f]/g,""))) return false;
      const norm=(v:string)=>v.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
      const query=smartQuery.split(/\s+/).filter(w=>w && !(cinemaOnly&&["cinema","film","filme"].includes(w))).join(" ");
      if(query && !catalogMatches([event.title,event.category,event.description,event.venue,event.organizer,event.locality].join(" "),query))return false;
      const searchable = normalizeSearch([event.title,event.category,event.description,event.venue,event.organizer,event.locality].filter(Boolean).join(" "));
      const searchableWords = searchable.split(" ").filter(Boolean);
      if (streamlined && skiEvent(event)) searchableWords.push("ski", "schi", "skiuri", "schiuri");
      if (manualWords.some(word => !searchableWords.some(candidate => candidate.startsWith(word)))) return false;
      if (locality && norm(event.locality) !== norm(locality)) return false;
      if (categoryFilter && eventCategory(event.category,event.title)!==categoryFilter) return false;
      if (spaceFilter) {
        const space=explicitEventSpace(event);
        if (spaceFilter==="indoor"?!space.indoor:!space.outdoor) return false;
      }
      if (ageFilter) {
        const match=streamlined?knownAgeMatch(event.age_label??"",Number(ageFilter)):eventAgeMatch(event.age_label??"",Number(ageFilter));
        if (match==="no" || (streamlined && match==="unknown" && !includeUnknownAge)) return false;
      }
      if (budgetFilter) {
        const price=lowestPublishedPrice(event.price_label??"");
        if (streamlined ? price===null || price>Number(budgetFilter) : !eventWithinBudget(event.price_label??"",Number(budgetFilter))) return false;
      }
      if ((freeOnly || lockedFree) && !/^(gratuit[ăe]?|intrare liberă|acces liber|0\s*(lei|ron))\b/i.test((event.price_label ?? "").trim())) return false;
      if (cinemaOnly && !event.category.toLocaleLowerCase("ro-RO").includes("cinema")) return false;
      const key = `${norm(event.title)}|${new Date(event.starts_at).getTime()}|${norm(event.venue ?? "")}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).sort((a, b) => a.starts_at.localeCompare(b.starts_at));
  }, [events, locality, cinemaOnly, freeOnly, christmasOnly, lockedFree, smartQuery, ageFilter, budgetFilter, eventSearch, searchingAll, futureEvents, streamlined, categoryFilter, spaceFilter, includeUnknownAge,clock]);
  const days = useMemo(() => {
    const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    return [...Array(mondayOffset(year, month)).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)] as (number | null)[];
  }, [year, month]);
  const dateOf = (day: number) => `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const onDay = (key: string) => { setFocusEvent(""); setSearchAllDates(false); setWeekendOnly(false); setSelected(key); setYear(Number(key.slice(0, 4))); setMonth(Number(key.slice(5, 7)) - 1); };
  const shiftMonth = (delta: number) => {
    setFocusEvent(""); setSearchAllDates(false); setWeekendOnly(false);
    const date = new Date(Date.UTC(year, month + delta, 1));
    const y = date.getUTCFullYear(), m = date.getUTCMonth();
    setYear(y); setMonth(m); setSelected(`${y}-${String(m + 1).padStart(2, "0")}-01`);
  };
  const todayDate = new Date(`${today}T12:00:00Z`);
  const weekday = todayDate.getUTCDay();
  const saturday = new Date(todayDate.getTime() + (weekday===0 ? -1 : (6 - weekday + 7) % 7) * 86400000);
  const sundayKey = dayKey(new Date(saturday.getTime()+86400000));
  const selectedEvents = searchingAll ? visible : visible.filter(event => weekendOnly ? eventOnDay(event,dayKey(saturday))||eventOnDay(event,sundayKey) : eventOnDay(event,selected));
  const eventsByDay = new Map<string,number>(); for(const day of days){if(day===null)continue;const key=dateOf(day);if(key<today)continue;eventsByDay.set(key,visible.filter(event=>eventOnDay(event,key)).length);}
  const upcoming = visible.filter(event => { const date = dayKey(new Date(event.starts_at)); return date > (weekendOnly ? sundayKey : selected) && date >= today; }).slice(0, christmasOnly||streamlined ? undefined : 12);
  const selectedGroups=groupEventSessions(selectedEvents);
  const upcomingGroups=streamlined?groupEventSessions(upcoming).slice(0,12):[];
  if (streamlined && !eventSearch.trim() && !smartQuery) {
    selectedGroups.sort(cityFirst);
    upcomingGroups.sort(cityFirst);
  }
  const selectedCount=streamlined?selectedGroups.length:selectedEvents.length;
  const filtered=!!(detailedFilters||locality||freeOnly);
  const clearFilters=()=>{setSmartQuery("");setEventSearch("");setSearchAllDates(true);setLocality("");setFreeOnly(false);setAgeFilter("");setIncludeUnknownAge(false);setBudgetFilter("");setCategoryFilter("");setSpaceFilter("");};
  const beginFilter=()=>{setFocusEvent("");};
  const displayLoading=searchingAll ? futureEvents===null && !searchError : loading;
  const displayError=searchingAll ? searchError : error;
  useEffect(()=>{
    if(loading||!focusEvent||focusedEvent.current===focusEvent||!selectedEvents.some(event=>event.id===focusEvent))return;
    const element=document.getElementById("event-"+focusEvent);
    if(element){focusedEvent.current=focusEvent;element.scrollIntoView({block:"start",behavior:"smooth"});}
  },[loading,focusEvent,selectedEvents]);
  // The home shortcut opens today's results directly, while normal calendar visits stay at the top.
  useEffect(()=>{
    if(!streamlined||displayLoading||selected!==today||focusEvent||directTodayScrolled.current)return;
    const params=new URLSearchParams(window.location.search);
    if(params.get("period")!=="today"||params.has("date")||params.has("event"))return;
    const list=document.getElementById("lista-evenimente");
    if(list){
      directTodayScrolled.current=true;
      list.scrollIntoView({block:"start",behavior:"instant"});
    }
  },[streamlined,displayLoading,selected,today,focusEvent]);
  const quickFilterStyle: CSSProperties|undefined = streamlined ? {gridColumn:"auto",minWidth:0,width:"100%",whiteSpace:"normal",padding:"0 4px",fontSize:12} : undefined;
  const proposeEvent = <Link className="text-link" href="/evenimente/adauga"><LocalText>＋ Propune un eveniment</LocalText></Link>;
  return (
    <section id="calendar-evenimente" className={compact ? "section" : "directory-section directory-full"} style={{ maxWidth: 1120, margin: streamlined ? "0 auto" : "32px auto", padding: streamlined ? "18px 16px 26px" : "24px 18px", scrollMarginTop: 8 }}>
      <div className="section-heading" style={streamlined?{marginBottom:12}:undefined}>
        <div><span className="eyebrow">KIDSCITY · ÎN ORAȘUL TĂU</span><h2 style={streamlined?{margin:"6px 0"}:undefined}>{compact ? <>Ce facem <span>cu cei mici?</span></> : <>{christmasOnly ? <>Magia <span>Crăciunului</span></> : cinemaOnly ? <>Cinema <span>pentru copii</span></> : <>Evenimente <span>în oraș</span></>}</>}</h2><p style={streamlined?{margin:"6px 0 0",lineHeight:1.5,fontSize:14}:undefined}>{compact ? "Evenimente în oraș · Timișoara, Dumbrăvița și împrejurimi. Alege o zi și descoperă ce se întâmplă." : (cinemaOnly ? "Proiecții pentru copii în Timișoara și împrejurimi. Afișăm doar programările confirmate." : streamlined ? "Alege o zi și descoperă evenimentele pentru copii din Timișoara și împrejurimi." : "Calendarul evenimentelor pentru copii din Timișoara, Dumbrăvița și împrejurimi, cu surse publice verificate.")}</p></div>
        {compact && <Link className="text-link" href="/evenimente">Calendar complet <ArrowRight size={16}/></Link>}
      </div>
      {!streamlined && !cinemaOnly && !christmasOnly && <Link href="/evenimente-speciale" className="text-link">🎄 Evenimente speciale – Magia Crăciunului <ArrowRight size={16}/></Link>}
      <div style={{ display: "grid", gridTemplateColumns: streamlined?"repeat(4, minmax(0, 1fr))":"repeat(2, minmax(0, 1fr))", gap: streamlined?6:9, margin: streamlined?"12px 0":"18px 0" }}>
        {smartQuery && <button style={{gridColumn:"1 / -1",minWidth:0}} className="filter-reset" onClick={()=>setSmartQuery("")}>Căutare: {smartQuery} ×</button>}<button className="filter-reset" style={quickFilterStyle} onClick={() => onDay(today)}>Astăzi</button>
        <button className="filter-reset" style={quickFilterStyle} onClick={() => { const d = new Date(todayDate.getTime() + 86400000); onDay(dayKey(d)); }}><LocalText>Mâine</LocalText></button>
        <button className="filter-reset" style={quickFilterStyle} onClick={() => { onDay(dayKey(saturday)); setWeekendOnly(true); }}>Weekend</button>
        {!lockedFree && <button className="filter-reset" style={quickFilterStyle} aria-pressed={freeOnly} onClick={() => setFreeOnly(v => !v)}>{freeOnly ? "✓ Gratuit" : "Gratuit"}</button>}
        {!streamlined&&(ageFilter||budgetFilter)&&<div style={{gridColumn:"1 / -1",fontSize:13,color:"#493799"}}>Filtre Kiki: {ageFilter?ageFilter+" ani":""}{ageFilter&&budgetFilter?" · ":""}{budgetFilter?"până la "+budgetFilter+" lei":""}</div>}
        {filtered&&<button type="button" className="filter-reset" style={{gridColumn:"1 / -1"}} onClick={clearFilters}>Vezi toate evenimentele · elimină filtrele ×</button>}
        <label style={{ gridColumn:"1 / -1", display: "flex", alignItems: "center", gap: 8 }}>Localitate <select aria-label="Filtrează localitatea" value={locality} onChange={e => setLocality(e.target.value)} style={{ padding: 9, borderRadius: 10, border: "1px solid #ddd5e8", background: "white" }}><option value="">Toate</option><option>Timișoara</option><option>Dumbrăvița</option><option>Giroc</option><option>Moșnița Nouă</option><option>Ghiroda</option><option>Murani</option><option value="Straja">Straja (Hunedoara) – tabere</option></select></label>
      </div>
      {!streamlined && !cinemaOnly && proposeEvent}
      <div style={{ background: "#fbf5ff", border: "1px solid #eee4f5", borderRadius: 22, padding: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns:"44px minmax(0,1fr) 44px", gridTemplateRows:"auto", width:"100%", minWidth:0, gap:8, alignItems: "center", marginBottom: 12 }}>
          <button aria-label="Luna anterioară" onClick={() => shiftMonth(-1)} style={{gridColumn:1,gridRow:1,width:44,minWidth:0,height:44,padding:0,display:"grid",placeItems:"center",border:"1px solid #e5d9f3",borderRadius:12,background:"white",color:"#7257d8",cursor:"pointer"}}><ArrowLeft size={18}/></button>
          <h3 style={{ textTransform: "capitalize", margin: 0,gridColumn:2,gridRow:1,minWidth:0,width:"100%",textAlign:"center",overflowWrap:"anywhere",fontSize:"clamp(16px,4vw,22px)" }}>{monthTitle(year, month)}</h3>
          <button aria-label="Luna următoare" onClick={() => shiftMonth(1)} style={{gridColumn:3,gridRow:1,width:44,minWidth:0,height:44,padding:0,display:"grid",placeItems:"center",border:"1px solid #e5d9f3",borderRadius:12,background:"white",color:"#7257d8",cursor:"pointer"}}><ArrowRight size={18}/></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,minmax(0,1fr))", gap: 5, textAlign: "center" }}>
          {["Lu","Ma","Mi","Jo","Vi","Sâ","Du"].map(d => <span key={d} style={{ fontSize: 12, color: "#7a718c" }}>{d}</span>)}
          {days.map((d, i) => d === null ? <span key={`empty-${i}`}/> : <button key={d} onClick={() => onDay(dateOf(d))} aria-pressed={selected === dateOf(d)} aria-label={dateOf(d)+": "+(eventsByDay.get(dateOf(d))??0)+(streamlined?" programări":" evenimente")} style={{ minHeight: 43, border: selected === dateOf(d) ? "2px solid #7356d5" : "1px solid #e5d9f3", borderRadius: 11, background: selected === dateOf(d) ? "#7356d5" : i%7>=5?"#f0eafa":"white", color: selected === dateOf(d) ? "white" : "#28324b", fontWeight: eventsByDay.has(dateOf(d)) ? 800 : 400, cursor: "pointer" }}><span style={{display:"block"}}>{d}</span>{eventsByDay.has(dateOf(d)) && <span style={{display:"block",fontSize:10,lineHeight:1.2}}>{eventsByDay.get(dateOf(d))}</span>}</button>)}
        </div>
      </div>
      {streamlined && <div role="search" aria-label="Caută evenimente" style={{marginTop:14}}>
        <label htmlFor="event-search" style={{display:"block",fontWeight:700,marginBottom:7}}>Caută evenimente</label>
        <div style={{display:"flex",alignItems:"center",gap:8,background:"white",border:"1px solid #dcd2ef",borderRadius:12,padding:"0 12px",minHeight:48}}>
          <Search size={20} aria-hidden="true" style={{flexShrink:0,color:"#7356d5"}}/>
          <input id="event-search" type="text" enterKeyHint="search" value={eventSearch} onChange={e=>{setEventSearch(e.target.value);setSmartQuery("");setFocusEvent("");}} placeholder="Ex. MINA, atelier, Crăciun..." style={{flex:1,minWidth:0,width:"100%",fontSize:16,background:"transparent",border:0,padding:"12px 0",color:"#28324b"}}/>
          {eventSearch && <button type="button" aria-label="Șterge căutarea" onClick={()=>{setEventSearch("");setSearchAllDates(true);}} style={{display:"grid",placeItems:"center",padding:8,border:0,background:"transparent",color:"#7356d5",cursor:"pointer",flexShrink:0}}><X size={18}/></button>}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,145px),1fr))",gap:10,marginTop:12}}>
          <label style={{display:"grid",gap:5,fontSize:14,fontWeight:700,minWidth:0}}>Vârsta copilului
            <select aria-label="Vârsta copilului" style={eventFilterSelect} value={ageFilter} onChange={e=>{setAgeFilter(e.target.value);setIncludeUnknownAge(false);beginFilter();}}>
              <option value="">Toate vârstele</option><option value="0">Sub 1 an</option>{Array.from({length:18},(_,i)=><option key={i+1} value={String(i+1)}>{i+1} {i===0?"an":"ani"}</option>)}
            </select>
          </label>
          <label style={{display:"grid",gap:5,fontSize:14,fontWeight:700,minWidth:0}}>Categorie
            <select aria-label="Categoria evenimentului" style={eventFilterSelect} value={categoryFilter} onChange={e=>{setCategoryFilter(e.target.value);beginFilter();}}>
              <option value="">Toate categoriile</option>{eventCategories.map(category=><option key={category} value={category}>{category}</option>)}
            </select>
          </label>
          <label style={{display:"grid",gap:5,fontSize:14,fontWeight:700,minWidth:0}}>Buget maxim (lei)
            <select aria-label="Buget maxim" style={eventFilterSelect} value={budgetFilter} onChange={e=>{setBudgetFilter(e.target.value);beginFilter();}}>
              <option value="">Orice tarif</option>{budgetFilter&&!["0","25","50","75","100","150","200","300"].includes(budgetFilter)&&<option value={budgetFilter}>Până la {budgetFilter} lei</option>}<option value="0">Gratuit</option>{[25,50,75,100,150,200,300].map(price=><option key={price} value={String(price)}>Până la {price} lei</option>)}
            </select>
          </label>
          <label style={{display:"grid",gap:5,fontSize:14,fontWeight:700,minWidth:0}}>Mediu
            <select aria-label="Mediul evenimentului" style={eventFilterSelect} value={spaceFilter} onChange={e=>{setSpaceFilter(e.target.value);beginFilter();}}>
              <option value="">Oriunde</option><option value="indoor">La interior</option><option value="outdoor">În aer liber</option>
            </select>
          </label>
        </div>
        {ageFilter&&<label style={{display:"flex",alignItems:"center",gap:8,marginTop:9,fontSize:14}}><input type="checkbox" checked={includeUnknownAge} onChange={e=>setIncludeUnknownAge(e.target.checked)}/> Include evenimentele cu vârstă neprecizată</label>}
        {budgetFilter&&<p style={{fontSize:13,color:"#63577d",margin:"8px 0 0"}}>Cel puțin un tarif publicat se încadrează în buget; costul total pentru familie poate fi diferit. Tarifele neprecizate sunt excluse.</p>}
        {spaceFilter&&<p style={{fontSize:13,color:"#63577d",margin:"8px 0 0"}}>Afișăm numai evenimentele pentru care mediul este menționat în informațiile publicate.</p>}
        {detailedFilters ? <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:10,alignItems:"center"}}>
          <button type="button" className="filter-reset" aria-pressed={searchingAll} style={searchingAll?{background:"#7356d5",color:"white",borderColor:"#7356d5"}:undefined} onClick={()=>setSearchAllDates(true)}>Toate datele viitoare</button>
          <button type="button" className="filter-reset" aria-pressed={!searchingAll} style={!searchingAll?{background:"#7356d5",color:"white",borderColor:"#7356d5"}:undefined} onClick={()=>setSearchAllDates(false)}>{weekendOnly?"Weekendul ales":"Ziua aleasă"}</button>
        </div> : <p style={{fontSize:13,color:"#767181",margin:"6px 0 0"}}>Caută după nume, organizator sau locație în toate datele viitoare.</p>}
      </div>}
      {streamlined && <nav aria-label="Mai multe evenimente" style={{display:"flex",flexWrap:"wrap",gap:"8px 16px",padding:"12px 0 0",fontSize:13}}>
        <Link className="text-link" href="/cinema-pentru-copii">🎬 Cinema pentru copii <ArrowRight size={14}/></Link>
        <Link className="text-link" href="/evenimente-speciale">🎄 Evenimente speciale <ArrowRight size={14}/></Link>
      </nav>}
      <div id={streamlined?"lista-evenimente":undefined} style={{ marginTop: 20, scrollMarginTop: 8 }}>
        <h3 style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}><CalendarDays size={20}/> {searchingAll ? "Rezultatele căutării" : weekendOnly ? "Evenimente în weekend" : new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${selected}T12:00:00Z`))}</h3>
        {streamlined&&<a href="#calendar-evenimente" className="text-link" style={{display:"inline-flex",marginBottom:12}}>Schimbă data · vezi calendarul <CalendarDays size={15}/></a>}
        {!displayLoading&&!displayError&&<p role="status" style={{fontWeight:700,color:"#5843a8",margin:"0 0 12px"}}>{selectedCount} {selectedCount===1?"eveniment":"evenimente"} {searchingAll?(selectedCount===1?"găsit":"găsite"):"în listă"}{streamlined&&selectedEvents.length!==selectedCount?" · "+selectedEvents.length+" programări":""}</p>}
        {displayLoading && selectedEvents.length === 0 ? <p><LocalText>Se încarcă evenimentele...</LocalText></p> : displayError && selectedEvents.length === 0 ? <p role="alert">{displayError}</p> : selectedEvents.length === 0 ? <div><p>{searchingAll?"Nu am găsit evenimente viitoare pentru această căutare. Încearcă un alt cuvânt sau elimină filtrele.":filtered?"Nu am găsit evenimente cu filtrele selectate pentru această zi.":"Nu avem evenimente listate pentru această zi. Încearcă o altă dată."}</p>{filtered&&<button type="button" className="filter-reset" onClick={clearFilters}>Elimină filtrele</button>}{!searchingAll&&upcoming.length>0&&<button type="button" className="filter-reset" onClick={()=>onDay(dayKey(new Date(upcoming[0].starts_at)))}>Următoarea zi cu evenimente →</button>}</div> :
          streamlined ? <div style={{display:"grid",gap:12}}>{selectedGroups.map(group=><GroupedEventCard key={group.key} group={group} focusEvent={focusEvent}/>)}</div> : cinemaOnly ? <FilmCards items={selectedEvents}/> : <div style={{ display: "grid", gap: 12 }}>
            {selectedEvents.map(event => <article key={event.id} id={"event-"+event.id} style={{ background: "white", border: focusEvent===event.id?"2px solid #7356d5":"1px solid #e9e3ed", scrollMarginTop:180, borderRadius: 17, padding: 17 }}>
              <span style={{ color: "#7557d5", fontWeight: 700 }}>{searchingAll ? new Intl.DateTimeFormat("ro-RO", {timeZone:zone, day:"numeric",month:"long",year:"numeric"}).format(new Date(event.starts_at))+" · " : weekendOnly ? dayKey(new Date(event.starts_at))+" · " : ""}{eventTime(event)} · {event.category}</span>
              <h3 style={{ margin: "8px 0" }}>{event.title}</h3>
              <p>{event.organizer}</p>
              <p style={{ display: "flex", alignItems: "center", gap: 6 }}><MapPin size={16}/>{event.venue ? `${event.venue}, ` : ""}{event.locality}</p>
              <p>{[event.age_label, event.price_label].filter(Boolean).join(" · ")}</p>
              {event.description && <p>{event.description}</p>}
              {event.ticket_url&&<a href={event.ticket_url} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",background:"#7356d5",color:"white",padding:"9px 12px",borderRadius:10,fontWeight:700,marginRight:12}}>Bilete / rezervare ↗</a>}<a href={event.source_url} target="_blank" rel="noopener noreferrer" style={{ color: "#7356d5", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}>Verifică la organizator <ExternalLink size={15}/></a><ShareEvent event={event}/><AddToCalendar event={event}/>
            </article>)}
          </div>}
      </div>
      {!searchingAll && <div style={{ marginTop: 28 }}>
        <h3 style={{ marginBottom: 14 }}>{streamlined?"Următoarele evenimente din calendar":<LocalText>Următoarele evenimente confirmate</LocalText>}</h3>
        {loading && upcoming.length === 0 ? <p><LocalText>Se încarcă...</LocalText></p> : error && upcoming.length === 0 ? <p role="alert">Nu am putut încărca lista: {error}</p> : upcoming.length === 0 ? <p><LocalText>Nu sunt încă evenimente listate pentru perioada următoare.</LocalText></p> :
          streamlined ? <div style={{display:"grid",gap:12}}>{upcomingGroups.map(group=><GroupedEventCard key={group.key} group={group}/>)}</div> : <div style={{ display: "grid", gap: 12 }}>
            {upcoming.map(event => <article key={event.id} style={{ border: "1px solid #e9e3ed", background: "#fff", borderRadius: 16, padding: 16 }}>
              <strong style={{ color: "#7456d8" }}>{campPeriod(event)?.label ?? new Intl.DateTimeFormat("ro-RO", { timeZone: zone, day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(event.starts_at))}</strong>
              <h4 style={{ margin: "7px 0" }}>{event.title}</h4>
              <p>{event.organizer} · {event.locality}{event.venue ? ` · ${event.venue}` : ""}</p>
              {event.description && <p>{event.description}</p>}
              {(event.age_label || event.price_label) && <p>{[event.age_label, event.price_label].filter(Boolean).join(" · ")}</p>}
              {event.ticket_url&&<a href={event.ticket_url} target="_blank" rel="noopener noreferrer" style={{display:"inline-block",background:"#7356d5",color:"white",padding:"9px 12px",borderRadius:10,fontWeight:700,marginRight:12}}>Bilete / rezervare ↗</a>}<a href={event.source_url} target="_blank" rel="noopener noreferrer" style={{ color: "#7456d8", fontWeight: 700 }}><LocalText>Sursa organizatorului ↗</LocalText></a><ShareEvent event={event}/><AddToCalendar event={event}/>
            </article>)}
          </div>}
      </div>}
      {streamlined && !cinemaOnly && <div style={{marginTop:20}}>{proposeEvent}</div>}
      <p style={{ marginTop: 14, fontSize: 13, color: "#767181" }}>{streamlined?"Evenimente cu sursă publică. Programările în așteptarea confirmării sunt marcate. Programul, biletele și disponibilitatea se pot modifica; confirmă direct cu organizatorul.":"Afișăm numai evenimente cu sursă și dată verificate. Programul, biletele și disponibilitatea pot suferi modificări: confirmă direct cu organizatorul."}</p>
    </section>
  );
}
