"use client";
import {useEffect,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import {cinemaScreenings} from "@/lib/cinema-screenings";
import {roads} from "@/lib/weekend-roads";
import {places} from "@/lib/weekend-places";
import {campPeriod} from "@/lib/event-period";
import {catalogMatches,cleanCatalogTerm,bucharestDayKey,eventDetailHref,eventAgeMatch,eventWithinBudget,freeCatalogLabel,catalogBudgetFit,catalogAgeFit} from "@/lib/catalog-search";
import {providerSlug} from "@/lib/provider-slug";

type Criteria={kind?:string;setting?:string;distance?:string;term:string;town?:string;age?:string;budget?:string;free:boolean;period:string;links:{name:string;href:string}[]};
type Hit={id:string;title:string;detail:string;href:string;external?:string;externalLabel?:string;rank:number;time?:number;group?:string;uncertain?:boolean};
type Group={name:string;hits:Hit[];error:boolean};
const safeUrl=(v:unknown)=>{try{const u=new URL(String(v??""));return ["https:","http:"].includes(u.protocol)?u.href:undefined;}catch{return undefined;}};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const day=bucharestDayKey;
const dateTime=(d:Date)=>new Intl.DateTimeFormat("ro-RO",{timeZone:"Europe/Bucharest",weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}).format(d);

// Only public catalog data is cached in this browser tab.
function cached<T extends {error:unknown}>(load:()=>PromiseLike<T>,ttl:number){
 let value:T|undefined,expires=0,pending:Promise<T>|undefined;
 return ():Promise<T>=>{
  if(value && Date.now()<expires)return Promise.resolve(value);
  if(pending)return pending;
  pending=Promise.resolve().then(load).then(result=>{
   if(!result.error){value=result;expires=Date.now()+ttl;}
   return result;
  }).finally(()=>{pending=undefined;});
  return pending;
 };
}
const client=createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co", "sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r", { auth: { persistSession: false, autoRefreshToken: false } });
const loadActivities=cached(()=>client.from("activity_catalog_entries").select("id,slug,activity_title,description,provider_name,address,provider_website,source_url,min_age_months,max_age_months,price_min_amount,price_max_amount,price_label,category:categories(name),location:localities(name)").eq("is_visible",true).neq("listing_status","closed").order("id").limit(1000),120000);
const loadEvents=cached(()=>client.from("kidscity_events").select("id,title,organizer,locality,venue,category,starts_at,ends_at,age_label,price_label,description,source_url,ticket_url,verification_status").in("verification_status",["verified","pending"]).gte("starts_at",new Date(Date.now()-86400000).toISOString()).order("starts_at").limit(1000),60000);
const pageSize=6;
const names=["Cursuri și activități","Evenimente","Cinema","Weekend în familie"];
const groupDescriptions=["Activități regulate; verifică programul înainte de vizită.","Evenimente datate, cu acces direct la detalii.","Alege o proiecție și verifică biletele.","Idei de excursii; verifică programul."];
function variedFirst(hits:Hit[]){
 const categories=new Set<string>(),first:Hit[]=[],rest:Hit[]=[];
 for(const h of hits){const key=h.group??h.id;if(categories.has(key))rest.push(h);else{categories.add(key);first.push(h);}}
 return [...first,...rest];
}

export default function BusolaResults({criteria:c,removeFilter,edit}:{criteria:Criteria;removeFilter?:(field:string)=>void;edit?:()=>void}){
const [groups,setGroups]=useState<Group[]|null>(null);
const [limits,setLimits]=useState<Record<string,number>>({});
useEffect(()=>{let active=true;setGroups(null);setLimits({});const run=async()=>{
const now=new Date();const today=day(now);const base=new Date(today+"T12:00:00Z");const dates:string[]=[];
if(c.period==="today")dates.push(today);
if(c.period==="tomorrow"){base.setUTCDate(base.getUTCDate()+1);dates.push(day(base));}
if(c.period==="weekend"){const w=base.getUTCDay();base.setUTCDate(base.getUTCDate()+(w===0?-1:(6-w+7)%7));dates.push(day(base));base.setUTCDate(base.getUTCDate()+1);dates.push(day(base));}
const playground=/\b(?:loc(?:uri)?\s+(?:de\s+)?joaca|spati(?:u|i)\s+(?:de\s+)?joaca|playgrounds?|play\s+areas?|spielplatz|spielplatze|jatszoter|igraonice?|igraliste)\b/g;
const playgroundText=/\b(?:loc(?:uri)?\s+(?:de\s+)?joaca|spati(?:u|i)\s+(?:de\s+)?joaca|playgrounds?|play\s+areas?|indoor\s+play|parc\s+de\s+joaca|joaca\s+indoor)\b/;
const query=norm(c.term);
const rest=query.replace(playground," ").trim();
const wantsPlayground=rest!==query.trim();
const wantsCinema=/^(cinema|film|filme)$/.test(cleanCatalogTerm(rest));
const meaningfulWords=cleanCatalogTerm(rest).split(/\s+/).filter(Boolean);
const isGeneral=!meaningfulWords.length&&!wantsPlayground;
// Exact title/provider matches outrank broad category matches (e.g. robotics vs generic STEM).
const directScore=(text:string)=>{const tokens=norm(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);return meaningfulWords.reduce((n,w)=>n+Number(tokens.some(t=>t===w||(w.length>=5&&t.startsWith(w.slice(0,-1))))),0);};
const relevance=(title:string,organizer:string,description:string)=>12*directScore(title)+7*directScore(organizer)+2*directScore(description);
const age=c.age!==undefined&&c.age!==""?Number(c.age):undefined;
const budget=c.budget!==undefined&&c.budget!==""?Number(c.budget):undefined;
const matches=(s:string,ignore:string[]=[])=>{
 const hay=norm(s);
 if(wantsPlayground&&!playgroundText.test(hay))return false;
 return catalogMatches(hay,rest.split(/[^\p{L}\p{N}]+/u).filter(w=>w&&!ignore.includes(w)).join(" "));
};
const groupHref=(name:string)=>c.links.find(l=>l.name===name)?.href??"/";
const out=names.map(name=>({name,hits:[] as Hit[],error:false}));
const results=await Promise.allSettled([loadActivities(),loadEvents()]);
const ar=results[0].status==="fulfilled"?results[0].value:null;
const er=results[1].status==="fulfilled"?results[1].value:null;
const nameOf=(v:unknown)=>{const x=Array.isArray(v)?v[0]:v;return x&&typeof x==="object"&&"name" in x?String(x.name):"";};
out[0].error=!ar||!!ar.error;out[1].error=!er||!!er.error;out[2].error=!er||!!er.error;
if(c.kind!=="events"&&!wantsCinema&&!c.period)for(const a of ar?.data??[]){
 const loc=nameOf(a.location),category=nameOf(a.category);
 if(!matches([a.activity_title,a.description,a.provider_name,category].join(" "))||(c.town&&norm(loc)!==norm(c.town)))continue;
 if(c.setting){
   const text=norm([a.activity_title,a.description,category].join(" "));
   if(!(c.setting==="interior"?/\b(interior|indoor)\b/:/\b(exterior|outdoor|aer liber)\b/).test(text))continue;
 }
 const ageKnown=a.min_age_months!=null&&a.max_age_months!=null&&!(a.min_age_months===0&&a.max_age_months===216);
 const ageFit=age!==undefined?catalogAgeFit(a.min_age_months,a.max_age_months,age*12,age*12+11):"yes";
 if(ageFit==="no")continue;
 if(c.free&&!((a.price_min_amount===0&&a.price_max_amount===0)||freeCatalogLabel(a.price_label??"")))continue;
 const budgetFit=budget!==undefined?catalogBudgetFit(a.price_min_amount,a.price_max_amount,a.price_label??"",budget):"yes";
 if(budgetFit==="no")continue;
 const uncertain=ageFit==="unknown"||budgetFit==="unknown";
 const label=ageKnown?Math.floor(a.min_age_months/12)+"–"+Math.floor(a.max_age_months/12)+" ani":"Vârsta: confirmă la organizator";
 const href="/furnizori/"+providerSlug(a.provider_name)+"#"+encodeURIComponent("activity-"+a.slug);
 out[0].hits.push({id:String(a.id),title:a.activity_title,detail:[a.provider_name,loc,a.address,a.price_label||"Preț de confirmat",label,uncertain?"Încadrarea în filtre se confirmă":""].filter(Boolean).join(" · "),href,uncertain,external:safeUrl(a.provider_website)||safeUrl(a.source_url),externalLabel:"Organizator ↗",rank:relevance(a.activity_title,a.provider_name,a.description??"")+(age!==undefined&&ageKnown?4:0)+(a.price_label?1:0),group:category||a.provider_name});
}
out[0].hits.sort((a,b)=>Number(!!a.uncertain)-Number(!!b.uncertain)||b.rank-a.rank||a.title.localeCompare(b.title,"ro"));
if(isGeneral)out[0].hits=[...variedFirst(out[0].hits.filter(h=>!h.uncertain)),...variedFirst(out[0].hits.filter(h=>h.uncertain))];
const seen=new Set<string>();
for(const e of [...(er?.data??[]),...cinemaScreenings]){
 const d=new Date(e.starts_at);if(!Number.isFinite(d.getTime()))continue;
 const date=day(d);
 if(date<today||(dates.length&&!dates.includes(date))||(c.town&&norm(e.locality??"")!==norm(c.town)))continue;
 // For open-ended suggestions show future sessions, not sessions already ended.
 if(!dates.length&&d<now&&(!e.ends_at||new Date(e.ends_at)<=now))continue;
 const cinema=norm(e.category??"").includes("cinema");
 if(wantsCinema&&!cinema)continue;
 if(!matches([e.title,e.organizer,e.venue,e.category,e.description].join(" "),cinema?["film","filme","cinema"]:[]))continue;
 if(c.free&&!freeCatalogLabel(e.price_label??""))continue;
 if(budget!==undefined&&!eventWithinBudget(e.price_label??"",budget))continue;
 const ageFit=age!==undefined?eventAgeMatch(e.age_label??"",age):"unknown";
 if(ageFit==="no")continue;
 const key=norm(e.title)+"|"+d.toISOString()+"|"+norm(e.venue??"");if(seen.has(key))continue;seen.add(key);
 const external=safeUrl(e.ticket_url)||safeUrl(e.source_url);
 const pending="verification_status" in e&&e.verification_status==="pending";
 const ageText=age!==undefined&&ageFit==="unknown"?"Vârsta: confirmă la organizator":e.age_label;
 out[cinema?2:1].hits.push({id:String(e.id),title:e.title,detail:[campPeriod(e)?.label ?? dateTime(d),e.venue||e.organizer,e.locality,e.price_label||"Preț de confirmat",ageText,pending?"Program de reconfirmat":""].filter(Boolean).join(" · "),href:eventDetailHref(String(e.id),date,cinema),external,externalLabel:e.ticket_url?"Bilete / rezervare ↗":"Organizator ↗",rank:relevance(e.title,e.organizer,e.description??"")+(ageFit==="yes"?4:0)+(pending?0:1),time:d.getTime()});
}
for(const i of [1,2])out[i].hits.sort((a,b)=>b.rank-a.rank||(a.time??0)-(b.time??0));
if(!wantsCinema&&!c.town&&!c.free&&!c.budget&&c.age===undefined&&(!c.period||c.period==="weekend"))for(const p of places){
 const km=roads[p.town]?.[0];
 if(c.distance&&(!km||km>Number(c.distance)))continue;
 if(matches([p.name,p.town,p.country,p.type,p.description].join(" "),["excursii","familie"]))out[3].hits.push({id:p.name,title:p.name,detail:p.town+" · "+p.country+(km?" · "+km+" km":"")+" · Confirmă programul",href:groupHref(names[3]),external:safeUrl(p.booking)||safeUrl(p.url),externalLabel:"Informații / rezervare ↗",rank:0});
}
if(active)setGroups((c.kind==="trip"?[out[3],out[1]]:c.kind==="events"?[out[1],out[2]]:c.kind==="play"?[out[0]]:wantsCinema?[out[2]]:isGeneral||c.period?[out[1],out[2],out[0],out[3]]:out).filter(g=>g.hits.length||g.error&&!(g.name===names[0]&&c.period)));
};run().catch(()=>{if(active)setGroups([{name:"Căutare",hits:[],error:true}]);});return()=>{active=false;};},[c]);
if(!groups)return <p role="status">Căutăm în KidsCity…</p>;
const relax=[
 ["town",c.town?"Toate localitățile":""],
 ["price",c.free||c.budget?"Orice preț":""],
 ["date",c.period?"Orice dată":""],
 ["setting",c.setting?"Interior și exterior":""],
 ["distance",c.distance?"Orice distanță":""]
].filter(([,label])=>label);
const noCourses=c.kind==="course"&&!groups.some(g=>g.name===names[0]);
const total=groups.reduce((n,g)=>n+g.hits.length,0);
return <div style={{display:"grid",gap:12,marginTop:12}}>
 {total>0&&c.kind!=="course"&&<p style={{margin:0,fontWeight:750,color:"#493799"}}>{total} rezultate în catalog</p>}
 {(!total||noCourses)&&!groups.some(g=>g.error)&&<div style={{background:"white",padding:14,borderRadius:12}}>
 <strong>{noCourses?"Nu am găsit cursuri cu aceste criterii.":"Nu am găsit rezultate cu aceste criterii."}</strong>
 {removeFilter&&relax.length>0?<><p style={{margin:"6px 0"}}>Încearcă să schimbi un singur filtru.</p>
 <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{relax.map(([field,label])=><button type="button" key={field} className="filter-reset" onClick={()=>removeFilter(field)}>{label}</button>)}</div></>:<p>Încearcă un termen mai general.</p>}
 {edit&&<button type="button" className="kc-search-action" onClick={edit}>Reformulează căutarea</button>}
 {c.links[0]&&<a href={c.links[0].href.split("?")[0]} style={{display:"block",color:"#493180",fontWeight:700}}>Explorează toate opțiunile din „{c.kind==="play"?"Locuri de joacă":c.links[0].name}” →</a>}
 </div>}
 {groups.map(g=>{
  const limit=limits[g.name]??pageSize;
  const firstUncertain=g.hits.findIndex(h=>h.uncertain);
  return <section key={g.name} style={{background:"white",borderRadius:14,padding:12,minWidth:0}}>
   <h3 style={{margin:"0 0 4px",fontSize:17}}>{c.kind==="play"?"Locuri de joacă":c.kind==="course"&&g.name===names[1]?"Evenimente conexe":g.name} · {g.hits.length}</h3>
   {g.hits.length>0&&<p style={{fontSize:12,color:"#62596e",margin:"0 0 8px"}}>{c.kind==="play"?"Verifică programul și condițiile de acces înainte de vizită.":groupDescriptions[names.indexOf(g.name)]}</p>}
   {g.error&&<p role="status">O parte din rezultate nu a putut fi încărcată. <a href={c.links.find(l=>l.name===g.name)?.href??"/evenimente"}>Deschide catalogul →</a></p>}
   {g.hits.slice(0,limit).map((h,i)=><article key={h.id} style={{padding:"12px 0",borderTop:"1px solid #eee9ff"}}>
    {i===firstUncertain&&<h4 style={{margin:"4px 0 12px"}}>Alte opțiuni – de confirmat la organizator</h4>}
    <a href={h.href} style={{fontSize:15,fontWeight:800,color:"#352878",textDecoration:"none",display:"block"}}>{h.title} →</a>
    <p style={{fontSize:13,margin:"5px 0 9px",lineHeight:1.5}}>{h.detail}</p>
    <div style={{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
     <a href={h.href} style={{display:"inline-block",background:"#f0ebff",borderRadius:9,padding:"8px 10px",fontSize:13,fontWeight:750,color:"#493799",textDecoration:"none"}}>Detalii în KidsCity →</a>
     {h.external&&<a href={h.external} target="_blank" rel="noopener noreferrer" style={{fontSize:13,fontWeight:700,color:"#493799"}}>{h.externalLabel}</a>}
    </div>
   </article>)}
   {g.hits.length>limit&&<button type="button" onClick={()=>setLimits(old=>({...old,[g.name]:limit+pageSize}))} style={{border:"1px solid #ded6f4",background:"#f7f4ff",color:"#493799",fontWeight:700,padding:10,borderRadius:10,width:"100%"}}>Mai arată {Math.min(pageSize,g.hits.length-limit)} rezultate · {g.hits.length-limit} rămase</button>}
   {g.hits.length>0&&<a href={c.links.find(l=>l.name===g.name)?.href??"/"} style={{display:"block",paddingTop:10,fontSize:13,color:"#493799"}}>Deschide lista completă →</a>}
  </section>;
 })}
 {total>0&&<small>Vârsta și prețul neprecizate trebuie confirmate la organizator. În cazul cursurilor și activităților, datele insuficiente pentru filtre sunt afișate separat; nu sunt rezultate garantate.</small>}
 </div>;
}
