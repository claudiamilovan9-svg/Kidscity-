"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";

const towns=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda","Murani","Straja"];
const categories=["Ateliere","Spectacole","Cinema","Concerte","Crăciun","Sport și mișcare","Tabere","Târguri și festivaluri","Alte evenimente"];
type Proposal={id:string;title:string;organizer:string;locality:string;venue:string;category:string;starts_local:string;ends_local:string|null;age_label:string|null;price_label:string|null;description:string;source_url:string|null;status:string;created_at:string};
const fields="id,title,organizer,locality,venue,category,starts_local,ends_local,age_label,price_label,description,source_url,status,created_at";
const date=(v:string)=>v.replace("T"," ").slice(0,16).split(" ").map((p,i)=>i===0?p.split("-").reverse().join("."):p).join(" ");
function Card({p,onDone}:{p:Proposal;onDone:()=>void}){
 const [source,setSource]=useState(p.source_url||"");
 const [locality,setLocality]=useState(towns.includes(p.locality)?p.locality:"");
 const [category,setCategory]=useState(p.category==="Cinema pentru copii"?"Cinema":categories.includes(p.category)?p.category:"");
 const [checked,setChecked]=useState(false);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const validSource=(()=>{try{const u=new URL(source);return u.protocol==="https:"&&!!u.hostname&&!u.username&&!u.password;}catch{return false;}})();
 async function decide(decision:"approved"|"rejected"){
  if(busy)return;
  if(decision==="approved"&&(!checked||!validSource||!locality||!category))return;
  if(decision==="rejected"&&!window.confirm("Respingi această propunere? Nu va fi publicată."))return;
  setBusy(true);setError("");
  try{
   const {error}=await createClient().rpc("kidscity_moderate_event",{p_id:p.id,p_decision:decision,p_source:decision==="approved"?source.trim():null,p_locality:decision==="approved"?locality:null,p_category:decision==="approved"?category:null});
   if(error){setError(error.code==="23505"?"Un eveniment cu această sursă, dată și titlu există deja. Verifică duplicatul înainte de publicare.":error.message||"Nu am putut salva decizia.");return;}
   onDone();
  }catch{setError("A intervenit o eroare. Încearcă din nou.");}
  finally{setBusy(false);}
 }
 return <article className="mod-card">
  <div className="mod-card-title"><h2>{p.title}</h2><span className="mod-pill">În așteptare</span></div>
  <p className="mod-meta">{date(p.starts_local)}{p.ends_local?" – "+date(p.ends_local):""} · {p.organizer}</p>
  <p className="mod-meta">{p.venue}, {p.locality} · {p.category}</p>
  {(p.age_label||p.price_label)&&<p className="mod-meta">{[p.age_label,p.price_label].filter(Boolean).join(" · ")}</p>}
  <p className="mod-desc">{p.description}</p>
  <label>Sursa publică verificată (HTTPS)<input type="url" maxLength={500} value={source} onChange={e=>{setSource(e.target.value);setChecked(false);}} placeholder="https://..."/></label>
  {validSource&&<a href={source} target="_blank" rel="noopener noreferrer">Deschide sursa ↗</a>}
  <div className="mod-grid">
   <label>Localitatea în calendar<select value={locality} onChange={e=>{setLocality(e.target.value);setChecked(false);}}><option value="">Alege localitatea</option>{towns.map(t=><option key={t}>{t}</option>)}</select></label>
   <label>Categoria în calendar<select value={category} onChange={e=>{setCategory(e.target.value);setChecked(false);}}><option value="">Alege categoria</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
  </div>
  <label className="mod-check"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)}/> Am verificat sursa, data, locația, descrierea și lipsa datelor personale despre copii.</label>
  {error&&<p role="alert" className="mod-error">{error}</p>}
  <div className="mod-actions"><button type="button" className="mod-primary" disabled={busy||!checked||!validSource||!locality||!category} onClick={()=>decide("approved")}>{busy?"Se salvează...":"Aprobă și publică"}</button><button type="button" className="mod-secondary" disabled={busy} onClick={()=>decide("rejected")}>Respinge</button></div>
 </article>
}
export default function ModerationPage(){
 const [state,setState]=useState<"loading"|"guest"|"denied"|"ready"|"error">("loading");
 const [items,setItems]=useState<Proposal[]>([]);
 const [notice,setNotice]=useState("");
 const [error,setError]=useState("");
 const [refresh,setRefresh]=useState(0);
 useEffect(()=>{
 let active=true;
 async function load(){
   try{
    const supabase=createClient();const {data:{user}}=await supabase.auth.getUser();
    if(!active)return;if(!user){setState("guest");return;}
    const {data:grant,error:grantError}=await supabase.from("kidscity_event_moderators").select("user_id").eq("user_id",user.id).maybeSingle();
    if(!active)return;if(grantError){setState("error");setError("Nu am putut verifica permisiunile.");return;}if(!grant){setState("denied");return;}
    const {data,error}=await supabase.from("kidscity_event_submissions").select(fields).eq("status","pending").order("created_at",{ascending:true}).limit(100);
    if(!active)return;if(error){setState("error");setError("Nu am putut încărca propunerile.");return;}
    setItems((data||[]) as Proposal[]);setState("ready");
   }catch{if(active){setState("error");setError("A intervenit o eroare. Reîncarcă pagina.");}}
 }
 load();return()=>{active=false;};
 },[refresh]);
 return <main className="mod-shell"><div className="mod-wrap"><Link href="/cont">← Contul meu</Link><h1>Moderare evenimente</h1><p>Verifică propunerile organizatorilor înainte de publicare în calendarul KidsCity.</p>
 {state==="loading"&&<p role="status">Se verifică sesiunea...</p>}
 {state==="guest"&&<section className="mod-card"><h2>Autentificare necesară</h2><Link href="/autentificare">Intră în cont</Link></section>}
 {state==="denied"&&<section className="mod-card"><h2>Acces restricționat</h2><p>Panoul este disponibil doar moderatorilor autorizați.</p></section>}
 {state==="error"&&<section className="mod-card"><p role="alert">{error}</p><button className="mod-secondary" onClick={()=>setRefresh(r=>r+1)}>Reîncarcă</button></section>}
 {state==="ready"&&<><div className="mod-summary"><strong>{items.length}{items.length===100?"+":""} propuneri în așteptare</strong><button className="mod-secondary" onClick={()=>setRefresh(r=>r+1)}>Actualizează</button></div>{notice&&<p role="status" className="mod-notice">{notice}</p>}{items.length===0?<section className="mod-card"><h2>Totul e la zi!</h2><p>Nu sunt propuneri noi de verificat.</p></section>:items.map(p=><Card key={p.id} p={p} onDone={()=>{setItems(v=>v.filter(x=>x.id!==p.id));setNotice("Decizia a fost salvată.");setRefresh(r=>r+1);}}/>)}</>}
 </div><style jsx global>{`
 .mod-shell{background:#fffaf4;min-height:100vh;padding:28px 16px 70px;color:#29243c}.mod-wrap{max-width:850px;margin:auto}.mod-wrap a{color:#6242c2;font-weight:650;overflow-wrap:anywhere}.mod-wrap h1{font-size:clamp(28px,5vw,40px);margin:18px 0 8px;line-height:1.2}.mod-wrap>p{color:#625970;line-height:1.5}.mod-card{background:white;border:1px solid #e8dfef;padding:clamp(16px,4vw,27px);border-radius:20px;margin-top:16px;box-shadow:0 10px 24px rgba(62,34,91,.05)}.mod-card-title,.mod-summary,.mod-actions{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px}.mod-card h2{margin:0;font-size:23px;overflow-wrap:anywhere}.mod-pill{background:#fff1ce;color:#7a5417;border-radius:20px;padding:7px 12px;font-size:13px;font-weight:700}.mod-meta{color:#655e72;font-size:14px;margin:9px 0;overflow-wrap:anywhere}.mod-desc{line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere;background:#faf7ff;border-radius:12px;padding:14px}.mod-card label{display:grid;gap:7px;margin:14px 0 8px;font-size:14px;font-weight:700}.mod-card input:not([type=checkbox]),.mod-card select{width:100%;min-width:0;box-sizing:border-box;padding:12px;border:1px solid #d5ccdf;border-radius:10px;font:inherit;font-weight:400;background:white;color:#29243c;font-size:16px}.mod-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.mod-card .mod-check{display:flex;align-items:flex-start;gap:9px;line-height:1.4;font-weight:500;margin:20px 0}.mod-check input{width:20px;height:20px;flex-shrink:0;accent-color:#6242c2}.mod-primary,.mod-secondary{min-height:44px;padding:11px 18px;font:inherit;font-weight:700;border-radius:12px;cursor:pointer}.mod-primary{background:#6242c2;color:white;border:0}.mod-secondary{background:white;border:1px solid #d5ccdf;color:#6242c2}.mod-primary:disabled,.mod-secondary:disabled{opacity:.55;cursor:not-allowed}.mod-summary{margin:24px 0 8px}.mod-notice{background:#e5f7ef;padding:12px;border-radius:12px;color:#256a4c}.mod-error{color:#9c1b35;overflow-wrap:anywhere}@media(max-width:550px){.mod-grid{grid-template-columns:1fr}.mod-actions button{width:100%}}
 `}</style></main>
}
