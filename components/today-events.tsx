"use client";
import DailyPlan from "./daily-plan";
import LocalText from "@/components/local-text";
import {useEffect,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import Link from "next/link";
const zone="Europe/Bucharest";
const day=(d:Date)=>new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).format(d);
type Event={id:string;title:string;locality:string;venue:string|null;starts_at:string;ends_at:string|null;price_label:string|null;source_url:string;verification_status:string};
function safeUrl(s:string){try{const u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:null;}catch{return null;}}
function recommendations(events:Event[],now:number){
 const seen=new Set<string>();
 const priority=(e:Event)=>Number(/\b(?:ski|schi)(?:uri(?:le)?|ul|at)?\b/i.test(e.title))*2+Number(e.verification_status!=="verified");
 return events.filter(e=>Date.parse(e.starts_at)>=now || (!!e.ends_at && Date.parse(e.ends_at)>now))
 .sort((a,b)=>priority(a)-priority(b)||Date.parse(a.starts_at)-Date.parse(b.starts_at))
 .filter(e=>{
   const key=e.title.trim().toLocaleLowerCase("ro");
   if(seen.has(key))return false;
   seen.add(key);
   return true;
 }).slice(0,3);
}
const hourInRomania=(d:Date)=>Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Bucharest",hour:"2-digit",hourCycle:"h23"}).format(d));
function selectDay(events:Event[],clock:number){
 const now=new Date(clock);
 const today=day(now);
 const tomorrow=new Date(Date.parse(today+"T12:00:00Z")+86400000).toISOString().slice(0,10);
 const remaining=recommendations(events.filter(e=>day(new Date(e.starts_at))<=today),clock);
 const next=recommendations(events.filter(e=>day(new Date(e.starts_at))===tomorrow),clock);
 const showNext=next.length>0&&!remaining.length;
 return {date:showNext?tomorrow:today,upcoming:showNext?next:remaining,showNext};
}
export default function TodayEvents(){
 const [clock,setClock]=useState(0);
 const [state,setState]=useState<{date:string;events:Event[];error:boolean}|null>(null);
 useEffect(()=>{
 let active=true;let lastDay="";let client:ReturnType<typeof createClient>|undefined;
 async function load(){
 const now=new Date(),date=day(now);if(active)setClock(now.getTime());const key=date+"-"+Math.floor(now.getTime()/900000);if(key===lastDay)return;lastDay=key;
 try{
 client??=createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co","sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r",{auth:{persistSession:false,autoRefreshToken:false}});
 const base=Date.parse(date+"T00:00:00Z");
 const {data,error}=await client.from("kidscity_events").select("id,title,locality,venue,starts_at,ends_at,price_label,source_url,verification_status").in("verification_status",["verified","pending"]).or("starts_at.gte."+new Date(base-4*3600000).toISOString()+",ends_at.gt."+now.toISOString()).lt("starts_at",new Date(base+48*3600000).toISOString()).order("starts_at").limit(1000);
 if(error)throw error;
 const rows=(data??[]) as Event[];
 if(active&&lastDay===key)setState({date,events:rows,error:false});
 }catch{if(lastDay!==key)return;lastDay="";if(active)setState({date,events:[],error:true});}
 }
 void load();const timer=setInterval(()=>void load(),60000);document.addEventListener("visibilitychange",load);return()=>{active=false;clearInterval(timer);document.removeEventListener("visibilitychange",load);};
 },[]);
 const {upcoming,showNext,date}=selectDay(state?.events??[],clock);
 const time=(s:string)=>new Date(s).toLocaleTimeString("ro-RO",{timeZone:zone,hour:"2-digit",minute:"2-digit"});
 return <section className="section" aria-labelledby="today-title"><div style={{background:"#fffaf4",border:"1px solid #eee9e3",borderRadius:22,padding:20}}><span className="eyebrow"><LocalText>CE FACEM ASTĂZI CU COPIII?</LocalText></span><DailyPlan today={clock?day(new Date(clock)):""} night={!!clock&&(hourInRomania(new Date(clock))>=21||hourInRomania(new Date(clock))<6)}/><h2 id="today-title" style={{margin:"8px 0"}}>{showNext?"🌙":"☀️"} <LocalText>{showNext?"Evenimente mâine":"Evenimente astăzi"}</LocalText></h2>{state&&<p style={{margin:"0 0 14px",color:"#69758a"}}>{new Date(date+"T12:00:00Z").toLocaleDateString("ro-RO",{timeZone:zone,weekday:"long",day:"numeric",month:"long"})}</p>}
 {!state?<p role="status"><LocalText>Încărcăm evenimentele zilei…</LocalText></p>:state.error?<p><LocalText>Calendarul nu este disponibil momentan.</LocalText></p>:!state.events.length?<p><LocalText>Nu avem încă evenimente publicate pentru astăzi. Descoperă alte idei în calendar.</LocalText></p>:!upcoming.length?<p>Nu mai sunt evenimente programate pentru azi. <Link className="text-link" href="/evenimente?period=tomorrow">Vezi ce urmează mâine →</Link></p>:<div style={{display:"grid",gap:10}}>{upcoming.map(e=><article key={e.id} style={{background:"#fff",border:"1px solid #eee9e3",borderRadius:14,padding:12}}><strong style={{color:"#7257d8"}}>{Date.parse(e.starts_at)<clock&&e.ends_at?"În desfășurare · până la "+(day(new Date(e.ends_at))!==date?new Date(e.ends_at).toLocaleDateString("ro-RO",{timeZone:zone})+" ":"")+time(e.ends_at):time(e.starts_at)}</strong><h3 style={{fontSize:17,margin:"4px 0"}}>{e.title}</h3><p style={{margin:"4px 0",fontSize:14}}>{[e.locality,e.venue,e.price_label||"Tarif neprecizat"].filter(Boolean).join(" · ")}</p>{e.verification_status==="pending"&&<small><LocalText>Confirmă programul cu organizatorul.</LocalText> </small>}{safeUrl(e.source_url)&&<a href={safeUrl(e.source_url)!} target="_blank" rel="noopener noreferrer" style={{color:"#7257d8",fontSize:14}}><LocalText>Detalii la sursă ↗</LocalText></a>}</article>)}</div>}
 <Link href={showNext?"/evenimente?date="+date:"/evenimente"} className="text-link" style={{marginTop:16,display:"inline-flex"}}><LocalText>Vezi calendarul complet →</LocalText></Link></div></section>;
}
