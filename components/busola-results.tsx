"use client";
import {useEffect,useState} from "react";
import {createClient} from "@supabase/supabase-js";
import {cinemaScreenings} from "@/lib/cinema-screenings";
import {places} from "@/lib/weekend-places";
import Link from "next/link";
import {catalogMatches} from "@/lib/catalog-search";
type Criteria={term:string;town?:string;age?:string;budget?:string;free:boolean;period:string;links:{name:string;href:string}[]};
type Hit={id:string;title:string;detail:string;href:string;external?:string};
const safeUrl=(v:unknown)=>{try{const u=new URL(String(v??""));return ["https:","http:"].includes(u.protocol)?u.href:undefined;}catch{return undefined;}};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const day=(d:Date)=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Bucharest",year:"numeric",month:"2-digit",day:"2-digit"}).format(d);
const freeLabel=(s:string)=>/^(gratuit[ae]?|intrare libera|acces liber|0\s*(lei|ron))\s*[.!]?$/.test(norm(s).trim());

// Only public catalog data is cached, in this browser tab's memory.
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
const loadActivities=cached(()=>client.from("activity_catalog_entries").select("id,activity_title,description,provider_name,address,provider_website,source_url,min_age_months,max_age_months,price_min_amount,price_max_amount,price_label,category:categories(name),location:localities(name)").eq("is_visible",true).neq("listing_status","closed").order("id").limit(1000),120000);
const loadEvents=cached(()=>client.from("kidscity_events").select("id,title,organizer,locality,venue,category,starts_at,age_label,price_label,description,source_url,ticket_url").in("verification_status",["verified","pending"]).gte("starts_at",new Date(Date.now()-86400000).toISOString()).order("starts_at").limit(1000),60000);

export default function BusolaResults({criteria:c}:{criteria:Criteria}){
const [groups,setGroups]=useState<{name:string;hits:Hit[];error?:boolean}[]|null>(null);
useEffect(()=>{let active=true;const run=async()=>{
const now=new Date();const today=day(now);const base=new Date(today+"T12:00:00Z");const dates:string[]=[];
if(c.period==="today")dates.push(today);
if(c.period==="tomorrow"){base.setUTCDate(base.getUTCDate()+1);dates.push(day(base));}
if(c.period==="weekend"){const w=base.getUTCDay();base.setUTCDate(base.getUTCDate()+(w===0?-1:(6-w+7)%7));dates.push(day(base));base.setUTCDate(base.getUTCDate()+1);dates.push(day(base));}
const playground=/\b(?:loc(?:uri)?\s+(?:de\s+)?joaca|spati(?:u|i)\s+(?:de\s+)?joaca|playgrounds?|play\s+areas?|spielplatz|spielplatze|jatszoter|igraonice?|igraliste)\b/g;
const playgroundText=/\b(?:loc(?:uri)?\s+(?:de\s+)?joaca|spati(?:u|i)\s+(?:de\s+)?joaca|playgrounds?|play\s+areas?|indoor\s+play|parc\s+de\s+joaca|joaca\s+indoor)\b/;
const query=norm(c.term);
const rest=query.replace(playground," ").trim();
const wantsPlayground=rest!==query.trim();
const matches=(s:string,ignore:string[]=[])=>{
 const hay=norm(s);
 if(wantsPlayground&&!playgroundText.test(hay))return false;
 return catalogMatches(hay,rest.split(/[^\p{L}\p{N}]+/u).filter(w=>w&&!ignore.includes(w)).join(" "));
};
const href=(name:string)=>c.links.find(l=>l.name===name)?.href??"/";
const names=["Cursuri și activități","Evenimente","Cinema","Weekend în familie"];
const out=names.map(name=>({name,hits:[] as Hit[],error:false}));
const [ar,er]=await Promise.all([loadActivities(),loadEvents()]);
const nameOf=(v:unknown)=>{const x=Array.isArray(v)?v[0]:v;return x&&typeof x==="object"&&"name" in x?String(x.name):"";};
out[0].error=!!ar.error;out[1].error=!!er.error;out[2].error=!!er.error;
for(const a of ar.data??[]){const loc=nameOf(a.location);if(c.period||!matches([a.activity_title,a.description,a.provider_name,nameOf(a.category)].join(" "))||(c.town&&norm(loc)!==norm(c.town)))continue;if(c.age!==undefined&&(!(a.min_age_months===0&&a.max_age_months===216)&&(a.min_age_months>Number(c.age)*12+11||a.max_age_months<Number(c.age)*12)))continue;if(c.free&&!((a.price_min_amount===0&&a.price_max_amount===0)||freeLabel(a.price_label??"")))continue;if(c.budget&&(a.price_max_amount===null||Number(a.price_max_amount)>Number(c.budget)))continue;out[0].hits.push({id:a.id,title:a.activity_title,detail:[a.provider_name,loc,a.address,a.price_label,c.age!==undefined&&a.min_age_months===0&&a.max_age_months===216?"Vârsta: confirmă la organizator":""].filter(Boolean).join(" · "),href:href(names[0]),external:safeUrl(a.provider_website)||safeUrl(a.source_url)});}
const seen=new Set<string>();for(const e of [...(er.data??[]),...cinemaScreenings]){const d=new Date(e.starts_at);if(day(d)<today||dates.length&&!dates.includes(day(d))||c.town&&norm(e.locality??"")!==norm(c.town))continue;const cinema=norm(e.category??"").includes("cinema");if(!matches([e.title,e.organizer,e.venue,e.category,e.description].join(" "),cinema?["film","filme","cinema"]:[]))continue;if(c.free&&!freeLabel(e.price_label??""))continue;if(c.budget&&!freeLabel(e.price_label??"")&&!/^\d+\s*lei$/.test(e.price_label??""))continue;if(c.budget&&!freeLabel(e.price_label??"")&&Number(parseInt(e.price_label??""))>Number(c.budget))continue;if(c.age!==undefined){const m=(e.age_label??"").match(/^(\d+)\s*[-–]\s*(\d+)\s*ani$/);const label=norm(e.age_label??"");const min=label.match(/^(\d+)\s*\+/);if(m&&(Number(c.age)<Number(m[1])||Number(c.age)>Number(m[2])))continue;if(min&&Number(c.age)<Number(min[1]))continue;if(!m&&!min&&!/famil|toate varstele|orice varsta/.test(label)&&label&&/\d/.test(label))continue;}const key=norm(e.title)+"|"+d.toISOString()+"|"+norm(e.venue??"");if(seen.has(key))continue;seen.add(key);out[cinema?2:1].hits.push({id:e.id,title:e.title,detail:[d.toLocaleString("ro-RO",{timeZone:"Europe/Bucharest",dateStyle:"short",timeStyle:"short"}),e.venue,e.price_label,c.age!==undefined&&!e.age_label?"Vârsta: confirmă la organizator":e.age_label].filter(Boolean).join(" · "),href:href(names[cinema?2:1]),external:safeUrl("ticket_url" in e?e.ticket_url:undefined)||safeUrl("source_url" in e?e.source_url:undefined)});}
if(!c.town&&!c.free&&!c.budget&&c.age===undefined&&(!c.period||c.period==="weekend"))for(const p of places){if(matches([p.name,p.town,p.country,p.type,p.description].join(" "),["excursii","familie"]))out[3].hits.push({id:p.name,title:p.name,detail:p.town+" · "+p.country+" · Confirmă programul",href:href(names[3])});}
if(active)setGroups(out);
};run().catch(()=>{if(active)setGroups([{name:"Căutare",hits:[],error:true}]);});return()=>{active=false;};},[c]);
if(!groups)return <p role="status">Căutăm în KidsCity…</p>;
return <div style={{display:"grid",gap:12,marginTop:12}}>{!groups.some(g=>g.hits.length||g.error)&&<p>Nu am găsit rezultate. Încearcă un termen mai general sau schimbă localitatea.</p>}{groups.filter(g=>g.hits.length||g.error).map(g=><section key={g.name} style={{background:"white",borderRadius:14,padding:12,minWidth:0}}><h3 style={{margin:"0 0 8px",fontSize:17}}>{g.name} · {g.hits.length}</h3>{g.error&&<p role="status">O parte din rezultate nu a putut fi încărcată.</p>}{!g.hits.length&&!g.error&&<p>Nu am găsit rezultate cu aceste criterii.</p>}{g.hits.slice(0,4).map(h=><article key={h.id} style={{padding:"8px 0",borderTop:"1px solid #eee9ff"}}><strong>{h.title}</strong><p style={{fontSize:13,margin:"4px 0"}}>{h.detail}</p>{h.external?<a href={h.external} target="_blank" rel="noopener noreferrer">Vezi pagina sursă ↗</a>:<Link href={h.href}>Vezi în KidsCity →</Link>}</article>)}{g.hits.length>4&&<Link href={c.links.find(l=>l.name===g.name)?.href??"/"}>Vezi mai multe →</Link>}</section>)}<small>Evenimentele fără vârstă precizată pot apărea cu mențiunea de confirmare; tarifele necunoscute sunt excluse dacă ai stabilit un buget. Confirmă programul la organizator.</small></div>;
}
