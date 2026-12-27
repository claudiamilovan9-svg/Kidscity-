"use client";
import {useEffect,useState} from "react";
type Place={name:string;town:string;age:number;type:string;country:string;description:string;km:number;min:number;url:string;price:string};
const defaults={age:5,adults:2,kids:1,budget:200,travel:60,hours:5,setting:"Ambele",meal:0,rate:0.6,reserve:0,start:10};
type Prefs=typeof defaults;
const home="Acasă";
const local=(name:string,description:string,inside=false):Place=>({name,description,town:"Timișoara",country:"România",age:0,type:inside?home:"Plimbări",min:0,km:0,price:"Fără bilet",url:inside?"/activitati-acasa":"https://visit-timisoara.com/ro/o-zi-in-timisoara/"});
const indoor=["Muzee și cultură","Știință și descoperire",home];
function candidates(places:Place[],f:Prefs){
 const pool=[...places,local("Parcul Rozelor","Descoperiți împreună forme și culori pe aleile parcului."),local("Piața Unirii","Căutați trei fațade colorate și desenați clădirea preferată."),local("Atelier de povești","Alegeți trei obiecte din casă și inventați împreună o poveste.",true),local("Galeria familiei","Desenați fiecare un animal și organizați o expoziție în sufragerie.",true)];
 return pool.flatMap(p=>{
 const inside=indoor.includes(p.type)&&p.name!=="Muzeul Satului Bănățean";
 const mixed=p.type==="Parcuri acvatice"||p.type==="Castele și istorie";
 const stay=p.type===home;
 const city=p.town==="Timișoara";
 if(p.name==="Arsenal Park"||f.age<p.age||(!city&&(!p.min||p.min>f.travel))||(f.setting!=="Ambele"&&(mixed||inside!==(f.setting==="Interior"))))return [];
 const free=stay||p.type==="Plimbări";
 const village=p.name==="Muzeul Satului Bănățean";
 if(!free&&!village&&!f.reserve)return [];
 const tickets=free?0:village?20*f.adults:f.reserve;
 const road=city?0:Math.ceil(p.km*2*f.rate);
 const food=f.meal*(f.adults+f.kids);
 const total=tickets+road+food;
 const ride=stay?0:city?20:p.min+(p.country==="România"?0:30);
 const visit=Math.min(stay?60:120,f.hours*60-2*ride-30);
 if(total>f.budget||visit<(stay||free?45:75))return [];
 const map=stay?"":"https://www.google.com/maps/dir/?api=1&origin=Timisoara&destination="+encodeURIComponent(p.name.split(" – ")[0]+", "+p.town+", "+p.country)+(city?"&travelmode=walking":"&travelmode=driving");
 const clock=(mins:number)=>String(Math.floor(mins/60)).padStart(2,"0")+":"+String(mins%60).padStart(2,"0");
 const start=f.start*60,arrive=start+ride,pause=arrive+visit,finish=pause+30+ride;
 const agenda=[...(stay?[]:[clock(start)+" · Plecare din Timișoara"+(city?" pe jos":" cu mașina")]),clock(arrive)+" · "+p.name,clock(pause)+(f.meal?" · Pauză de masă":" · Gustare de acasă"),...(stay?[]:[clock(pause+30)+" · Plecare spre casă"]),clock(finish)+" · Sfârșitul planului"];
 const backup=inside?"Dacă se închide, faceți acasă un teatru de umbre.":"Dacă plouă, faceți acasă un colaj cu locul pe care voiați să-l vizitați.";
 const cost="Total estimat "+total+" lei · transport "+road+" · masă "+food+" · bilete "+tickets+(!free&&!village?" (rezervă introdusă, tarif neconfirmat)":"");
 return [{p,agenda,cost,backup,total,map,ride,finish,stay,unverified:!free&&!village}];
 }).sort((a,b)=>Number(a.stay)-Number(b.stay)||Number(a.unverified)-Number(b.unverified)||b.ride-a.ride);
}

const storage="kc-weekend-plan-v1";
export default function WeekendPlanner({places}:{places:Place[]}){
 const [f,set]=useState(defaults),[chosen,pick]=useState(""),[saved,save]=useState(""),[note,say]=useState("");
 const list=candidates(places,f);
 const plan=list.find(x=>x.p.name===chosen);
 useEffect(()=>{try{save(localStorage.getItem(storage)||"")}catch{}},[]);
 function field(k:keyof Prefs,title:string,options?:Array<[number|string,string]>,min=0,max=10000){
 const change=(value:string)=>{set({...f,[k]:k==="setting"?value:Number(value)});pick("");say("")};
 return <label>{title}{options?<select value={f[k]} onChange={e=>change(e.target.value)}>{options.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select>:<input required type="number" step={k==="rate"?0.01:1} min={min} max={max} value={f[k]} onChange={e=>change(e.target.value)}/>}</label>
 }
 function generate(random:boolean){
 const choices=random&&list.length>1?list.filter(x=>x.p.name!==chosen):list;
 const x=choices[random?Math.floor(Math.random()*choices.length):0];
 pick(x?.p.name||"");say(!x?"Nu am găsit o variantă. Încearcă o gustare de acasă sau mai mult timp.":random&&list.length===1?"O singură opțiune corespunde filtrelor.":"");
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
 <p>Estimare dus-întors cu mașina. În oraș presupunem 20 min pe jos pe sens. Pentru străinătate adăugăm 30 min pe sens, fără garanții la frontieră. Orele sunt cele ale României.</p></details>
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
