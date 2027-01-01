"use client";
import Link from "next/link";
import LocalText from "@/components/local-text";
import {useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";
const hourInRomania=(d:Date)=>Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Bucharest",hour:"2-digit",hourCycle:"h23"}).format(d));
const actions=[
  ["🎁","Activități gratuite","/gratuit","#e0f3e9"],
  ["🌈","Ghidul familiei","/ghid-familie","#ebe5ff"],
  ["📍","În apropiere","/harta","#e1edff"],
  ["🎂","Aniversări","/aniversari","#ffe8df"],
  ["🎨","Activități acasă","/activitati-acasa","#e0f3e9"],
  ["🩺","Medici și sănătate","/sanatate","#e0f3e9"],
  ["🍎","Bucătăria KidsCity","/bucataria-kids","#fff0d5"],
  ["🎬","Cinema","/cinema-pentru-copii","#eee6ff"],
  ["🏷️","Oferte și reduceri","/oferte","#fce5f0"],
  ["❤️","Favoritele mele","/favorite","#fce5f0"]
];
const plans=[
  ["☀️","Evenimente azi","/evenimente?period=today","#fff0d5"],
  ["🌳","Planifică weekendul","/weekend","#dff2ed"],
];
export default function HomeQuickActions(){
 const [date,D]=useState("");
 const [hour,setHour]=useState<number|null>(null);
 const [first,setFirst]=useState("");
 useEffect(()=>{
   const update=()=>{
     const now=new Date();
     D(new Intl.DateTimeFormat("ro-RO",{timeZone:"Europe/Bucharest",weekday:"long",day:"numeric",month:"long"}).format(now));
     setHour(hourInRomania(now));
   };
   update();
   const id=setInterval(update,60000);
   document.addEventListener("visibilitychange",update);
   const {data:{subscription}}=createClient().auth.onAuthStateChange((_,session)=>{
     const m=session?.user.user_metadata;
     const given=[m?.given_name,m?.first_name].find(x=>typeof x==="string"&&x.trim());
     const full=[m?.full_name,m?.name].find(x=>typeof x==="string"&&x.trim());
     const value=given?.trim()||full?.trim().split(/\s+/).at(-1)||"";
     setFirst(value.length<=30&&!value.includes("@")?value:"");
   });
   return()=>{clearInterval(id);document.removeEventListener("visibilitychange",update);subscription.unsubscribe()};
 },[]);
 const evening=hour!==null&&(hour>=18||hour<5);
 const afternoon=hour!==null&&hour>=12&&hour<18;
 return <section className="kc-quick" aria-label="Idei rapide pentru familie"><div className="kc-quick-heading"><div><div className="kc-greeting" style={{overflowWrap:"anywhere"}}>{hour===null?<LocalText>Bine ai venit în KidsCity!</LocalText>:afternoon?<><LocalText>Ce facem azi?</LocalText> 🎒</>:<><LocalText>{evening?"Bună seara":"Bună dimineața"}</LocalText>{first?", "+first:""}! {evening?"🌙":"☀️"}</>}</div></div>{date&&<small>{date}</small>}</div>
<h1 className="kc-home-title"><LocalText>Activități și evenimente pentru copii în Timișoara și împrejurimi</LocalText></h1>
<form role="search" aria-label="Căutare rapidă în Busola KidsCity" className="kc-fast-search" onSubmit={event=>{
  event.preventDefault();
  const field=event.currentTarget.querySelector("input");
  const term=field?.value.trim();
  if(!term){field?.focus();return;}
  field?.blur();
  window.dispatchEvent(new CustomEvent("kidscity-search",{detail:term}));
}}>
  <input id="kc-home-query" type="search" required maxLength={180} aria-label="Activitate, vârstă sau localitate" placeholder="Înot, 5 ani, Dumbrăvița…" />
  <button type="submit"><LocalText>Descoperă</LocalText></button>
</form>
<nav className="kc-plans" aria-label="Planifică o ieșire">
 {plans.map(([emoji,title,href])=><Link key={href} href={href}><span aria-hidden="true">{emoji}</span><LocalText>{title}</LocalText></Link>)}
</nav>
<nav className="kc-quick-grid" aria-label="Acces rapid">{actions.slice(0,6).map(([emoji,title,href,color])=><Link key={href} href={href} style={{background:color}}><span aria-hidden="true">{emoji}</span><strong><LocalText>{title}</LocalText></strong></Link>)}</nav>
<Link href="/baby" style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",borderRadius:15,background:"#ffeadf",color:"#492c55",marginTop:8,textDecoration:"none"}}><span aria-hidden="true" style={{fontSize:25}}>🧸</span><strong>KidsCity Baby · 0–3 ani</strong><span style={{marginLeft:"auto"}}>→</span></Link><details className="kc-all-actions"><summary>Mai multe idei</summary><nav className="kc-quick-grid" aria-label="Alte secțiuni">{actions.slice(6).map(([emoji,title,href,color])=><Link key={href} href={href} style={{background:color}}><span aria-hidden="true">{emoji}</span><strong><LocalText>{title}</LocalText></strong></Link>)}</nav></details><button type="button" className="kc-ask-kiki" onClick={()=>window.dispatchEvent(new Event("kidscity-open-kiki"))}><span aria-hidden="true">✨</span><span><strong>Întreabă-l pe Kiki</strong><small>Spune-mi vârsta copilului și îți propun activități potrivite.</small></span><span aria-hidden="true">→</span></button><style>{`
.kc-quick .kc-home-title{font:600 clamp(16px,2vw,20px)/1.35 'DM Sans',sans-serif;color:#44346c;margin:0 0 12px;letter-spacing:normal}
.kc-fast-search{display:flex;gap:6px;padding:5px;border:1px solid #ac97dc;border-radius:16px;background:white;margin-bottom:12px}
.kc-fast-search:focus-within{outline:2px solid #6547c1;outline-offset:2px}
.kc-fast-search input{flex:1;min-width:0;width:100%;padding:0 8px;border:0;border-radius:10px;font:inherit;font-size:16px;color:#253047}
.kc-fast-search button{background:#563bad;color:white;font:inherit;font-weight:700;min-height:44px;padding:0 18px;border:0;border-radius:12px;cursor:pointer}
.kc-fast-search button:hover{background:#402981}
@media(max-width:480px){.kc-fast-search button{font-size:14px;padding:0 10px}.kc-fast-search input{padding:0 3px}}
.kc-quick{max-width:1120px;margin:auto;padding:16px 14px 8px;color:#253047}.kc-quick-heading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px}.kc-quick-heading .kc-greeting{font-weight:800;font-size:clamp(24px,5vw,38px);line-height:1.2;margin:0}.kc-quick-heading p{margin:5px 0 0;font-size:15px}.kc-quick-heading small{color:#62596e}.kc-ask-kiki{display:flex;align-items:center;gap:12px;width:100%;border:0;background:#6547c1;color:white;padding:13px 15px;border-radius:16px;text-align:left;cursor:pointer;font:inherit}.kc-ask-kiki span:nth-child(2){flex:1;min-width:0}.kc-ask-kiki strong,.kc-ask-kiki small{display:block}.kc-ask-kiki small{color:#fff;font-size:12px;margin-top:3px}.kc-quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}.kc-quick-grid a{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:76px;padding:8px 4px;border-radius:13px;border:1px solid #25304712;color:#253047;text-decoration:none;overflow-wrap:normal;word-break:normal;line-height:1.25}.kc-quick-grid a > span{font-size:24px;margin-bottom:5px}.kc-quick-grid a strong,.kc-quick-grid a strong span{font-size:clamp(13px,3.4vw,16px);line-height:1.25; margin:0;overflow-wrap:normal;word-break:normal}.kc-quick-grid a strong{max-width:100%}@media(max-width:370px){.kc-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}.kc-quick a:focus-visible,.kc-ask-kiki:focus-visible{outline:3px solid #7257d8;outline-offset:2px}@media(min-width:800px){.kc-quick-grid{grid-template-columns:repeat(6,minmax(0,1fr))}}
.kc-plans{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}
.kc-plans a{display:flex;align-items:center;justify-content:center;text-align:center;gap:6px;min-height:50px;border-radius:14px;background:#563bad;color:white;font-size:15px;line-height:1.2;font-weight:800;padding:8px;text-decoration:none}
.kc-plans a:last-child{background:#e8e2ff;color:#402981}
.kc-plans a:hover,.kc-quick-grid a:hover{filter:brightness(.96)}
.kc-all-actions .kc-quick-grid{grid-template-columns:repeat(4,minmax(0,1fr));margin:0 0 10px}
@media(max-width:600px){.kc-all-actions .kc-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
.kc-all-actions summary{padding:12px 4px;color:#52389b;font-weight:700;cursor:pointer;text-align:center}
@media(max-width:800px){.kc-ask-kiki{display:none}.kc-quick-heading p{display:none}.kc-quick-heading{margin-bottom:4px}.kc-quick-grid a{min-height:68px}.kc-quick-grid a strong{overflow-wrap:anywhere}.kc-quick{padding-top:10px;padding-bottom:0}}
@media(min-width:801px){.kc-ask-kiki{margin-top:8px}}
`}</style></section>}
