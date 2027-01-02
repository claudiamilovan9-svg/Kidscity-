"use client";
import {useEffect,useState} from "react";
import {candidates,defaults,type Prefs,type Place} from "@/lib/weekend-candidates";
const storage="kc-weekend-plan-v1";
export default function WeekendPlanner({places}:{places:Place[]}){
 const [f,set]=useState(defaults),[chosen,pick]=useState(""),[saved,save]=useState(""),[note,say]=useState("");
 const list=Object.values(f).some(v=>typeof v==="number"&&!Number.isFinite(v))?[]:candidates(places,f);
 const plan=list.find(x=>x.p.name===chosen);
 useEffect(()=>{try{save(localStorage.getItem(storage)||"")}catch{}},[]);
 function field(k:keyof Prefs,title:string,options?:Array<[number|string,string]>,min=0,max=10000){
 const change=(value:string)=>{set({...f,[k]:k==="setting"?value:value===""?NaN:Number(value)});pick("");say("")};
 return <label>{title}{options?<select value={f[k]} onChange={e=>change(e.target.value)}>{options.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>:<input required type="number" step={k==="rate"?0.01:1} min={min} max={max} value={Number.isNaN(f[k])?"":f[k]} onChange={e=>change(e.target.value)}/>}</label>
 }
 function generate(random:boolean){
 const choices=random&&list.length>1?list.filter(x=>x.p.name!==chosen):list;
 const x=choices[random?Math.floor(Math.random()*choices.length):0];
 pick(x?.p.name||"");say(!x?f.meal*(f.adults+f.kids)>f.budget?"Masa pentru familie costă "+f.meal*(f.adults+f.kids)+" lei și depășește bugetul. Ajustează suma pe persoană sau bugetul total.":"Nu am găsit o variantă. Încearcă o gustare de acasă sau mai mult timp.":random&&list.length===1?"O singură opțiune corespunde filtrelor.":"");
 }
 const message=plan?[plan.p.name+" · "+plan.p.town,...plan.agenda,plan.p.description,plan.cost,plan.backup,plan.map,"https://www.kidscityapp.ro/weekend#plan"].filter(Boolean).join("\n"):"";
 function keep(value:string){try{if(value)localStorage.setItem(storage,value);else localStorage.removeItem(storage);save(value);say(value?"Plan salvat în acest browser.":"Plan șters.")}catch{say("Browserul nu permite salvarea locală.")}}
 return <details id="plan" open style={{background:"#f3efff",borderRadius:18,padding:16,marginTop:16,scrollMarginTop:185}}>
 <summary style={{cursor:"pointer",fontWeight:800,fontSize:19}}>✨ Kiki · Organizează-mi weekendul</summary>
 <p>Potrivește o ieșire cu timpul și bugetul familiei. Pentru ploaie, selectează Interior.</p>
 <form onSubmit={e=>{e.preventDefault();generate((e.nativeEvent as SubmitEvent).submitter?.id==="surprise")}}>
 {field("age","Cel mai mic copil (ani)",undefined,0,17)}
 {field("budget","Buget total (lei)",[[0,"Gratuit"],[100,"100"],[200,"200"],[300,"300"],[500,"500"],[1000,"1.000"]])}
 {field("adults","Adulți",undefined,1,10)}{field("kids","Copii",undefined,1,12)}
 {field("travel","Drum pe sens",[[0,"În oraș"],[30,"Max. 30 min"],[60,"Max. 60 min"],[120,"Max. 120 min"]])}
 {field("hours","Timp disponibil", [2,3,5,8,10].map(n=>[n,n+" ore"]))}
 {field("setting","Preferință",["Ambele","Interior","Exterior"].map(x=>[x,x]))}
 {field("start","Ora de început",[8,9,10,11,12,13].map(n=>[n,n+":00"]))}
 {field("meal","Masă (lei/pers.)")}{field("reserve","Bilete incerte (lei/familie)")}
 <details style={{gridColumn:"1/-1"}}><summary>Calcul și cost pe kilometru</summary>{field("rate","Combustibil (lei/km)",undefined,0.01,10)}
 <p>Estimare dus-întors cu mașina. În oraș presupunem 20 min pe jos pe sens. Pentru străinătate includem în limita de drum 30 min pe sens pentru frontieră, fără garanții la frontieră. Orele sunt cele ale României.</p></details>
 <small style={{gridColumn:"1/-1"}}>0 la masă înseamnă gustare de acasă. Lasă 0 la bilete pentru a exclude tarifele necunoscute sau în valută. Parcarea și taxele rutiere se adaugă separat.</small>
 <button type="submit">Creează planul</button><button type="submit" id="surprise" style={{background:"#246554"}}>🎲 Surprinde-mă</button>
 </form>
 <div aria-live="polite">
 {plan&&<article><small>{plan.p.town} · {plan.p.country}</small><h3>{plan.p.name}</h3><p>{plan.p.description}</p>
 {plan.agenda.map(x=><p key={x}>{x}</p>)}<strong>{plan.cost}</strong>
 {plan.unverified&&<p>{plan.p.price}. Confirmă prețul înainte de plecare.</p>}
 <p>{plan.backup}</p><p>Verifică orarul și disponibilitatea. Planul este orientativ.</p>
 {plan.map&&<a href={plan.map} target="_blank" rel="noopener noreferrer">Traseu ↗</a>}<a href={plan.p.url}>Detalii</a>
 <button type="button" onClick={()=>keep(message)}>{saved?"Înlocuiește planul salvat":"❤️ Salvează planul"}</button>
 <a href={"https://wa.me/?text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">Trimite pe WhatsApp ↗</a></article>}
 <p role="status">{note}</p></div>
 {saved&&<details><summary>Planul salvat pe acest dispozitiv</summary><p style={{whiteSpace:"pre-line",overflowWrap:"anywhere"}}>{saved}</p><a href={"https://wa.me/?text="+encodeURIComponent(saved)}>WhatsApp ↗</a><button type="button" onClick={()=>keep("")}>Șterge planul</button></details>}
 </details>
}
