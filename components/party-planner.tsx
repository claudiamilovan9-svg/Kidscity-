"use client";
import {partyOffers} from "@/lib/party-offers";
import {useEffect,useState} from "react";
import Link from "next/link";
import {createClient} from "@/lib/supabase/client";
import {partyDirectory} from "@/lib/party-directory";
import {packageCost,rateKeys,ageThemes,amount,budgetCategories,cardLines,checklist,initialPlan,palettes,restorePlan,totals,type Plan,type Guest} from "@/lib/party-plan";

type Provider={name:string;slug:string;locality:string;description:string;minAge:number|null;maxAge:number|null};
const money=(n:number)=>n.toLocaleString("ro-RO",{maximumFractionDigits:2})+" lei";
const sections=[["detalii","🎈 Detalii"],["buget","💰 Buget"],["invitati","👥 Invitați"],["furnizori","📍 Furnizori"],["organizare","✅ Organizare"],["invitatie","💌 Invitații"]];
type State={userId:string|null;initial:Plan;loaded:boolean;error:boolean};
export default function PartyPlanner({providers}:{providers:Provider[]}){
 const [userId,setUserId]=useState<string|null|undefined>(undefined);
 const [state,setState]=useState<State|null>(null);
 const [retry,setRetry]=useState(0);
 useEffect(()=>{const db=createClient();const {data:{subscription}}=db.auth.onAuthStateChange((_event,session)=>setUserId(session?.user?.id??null));return()=>subscription.unsubscribe();},[]);
 useEffect(()=>{
   if(userId===undefined)return;let active=true;
   if(!userId){setState({userId:null,initial:initialPlan(),loaded:false,error:false});return;}
   async function load(){try{const {data,error}=await createClient().from("birthday_party_plans").select("plan").eq("user_id",userId!).maybeSingle();if(!active)return;if(error)throw error;setState({userId:userId!,initial:restorePlan(data?.plan),loaded:!!data,error:false});}catch{if(active)setState({userId:userId!,initial:initialPlan(),loaded:false,error:true});}}
   load();return()=>{active=false;};
 },[userId,retry]);
 if(!state||state.userId!==userId)return <p className="party-panel" role="status">Se pregătește planificatorul…</p>;
 if(state.error)return <div className="party-panel"><p>Nu am putut încărca planul tău. Nu vom suprascrie datele existente.</p><button className="party-primary" type="button" onClick={()=>{setState(null);setRetry(v=>v+1);}}>Încearcă din nou</button></div>;
 return <PartyEditor key={state.userId??"guest"} initial={state.initial} userId={state.userId} loaded={state.loaded} providers={providers}/>;
}

function PartyEditor({initial,userId,loaded,providers}:{initial:Plan;userId:string|null;loaded:boolean;providers:Provider[]}){
 const [draft,setPlan]=useState(initial);
 const weekend=!draft.weekday;
 const offers=partyOffers(draft.children,Number(draft.age),draft.date,weekend,draft.adults);
 const chosen=offers.find(o=>o.label===draft.offer && o.place===draft.place);
 const active=chosen&&!chosen.reason?chosen:undefined;
 const plan:Plan=draft.offer?{...draft,autoPrice:true,kibo:active?.included===10,rates:{base:active?.base??0,included:active?.included??0,extra:active?.extra??0,adult:active?draft.rates.adult:0}}:draft;
 const venues=Array.from(new Set([...partyDirectory.find(s=>s.id==="locatii")!.providers.map(v=>v[0] as string),...providers.map(p=>p.name)]));
 const matchPlace=(name:string)=>offers.filter(o=>name.toLowerCase()===o.place.toLowerCase()||["animus arena","kidspark","zero gravity","camelot playground"].some(key=>name.toLowerCase().includes(key)&&o.place.toLowerCase().includes(key)));
 const choose=(name:string,label?:string)=>{
   const matches=matchPlace(name);
   const item=label?matches.find(o=>o.label===label):matches.find(o=>!o.reason)??matches[0];
   const place=item?.place??name;
   const changed=place!==plan.place;
   if(!changed&&!item)return;
   if((changed||item)&&((!plan.offer&&(Object.values(plan.rates).some(Boolean)||plan.budget[0].planned))||(changed&&draft.rates.adult))&&!window.confirm("Înlocuiești tariful locației? Celelalte categorii de buget se păstrează."))return;
   setPlan({...draft,place,offer:item?.label,autoPrice:!!item,kibo:false,rates:{base:0,included:0,extra:0,adult:draft.autoPrice?draft.rates.adult:0},budget:plan.budget.map((b,i)=>i?b:{...b,planned:0})});
   setNotice("");
 };
 const manual=()=>setPlan({...plan,offer:"",autoPrice:true,kibo:false,rates:initialPlan().rates});


 const [saved,setSaved]=useState(JSON.stringify(initial));
 const [hasSaved,setHasSaved]=useState(loaded);
 const [busy,setBusy]=useState(false);
 const [notice,setNotice]=useState("");
 const [guest,setGuest]=useState("");
 const [item,setItem]=useState("");
 const [location,setLocation]=useState("");
 const [filterAge,setFilterAge]=useState(true);
 const [providerLimit,setProviderLimit]=useState(8);
 const [cardNotice,setCardNotice]=useState("");
 const dirty=JSON.stringify(plan)!==saved;
 const update=<K extends keyof Plan,>(key:K,value:Plan[K])=>{setPlan(p=>({...p,[key]:value}));setNotice("");};
 const t=totals(plan);const done=plan.done.filter(Boolean).length; 
 const extras=plan.budget.slice(1).reduce((sum,row)=>sum+row.planned,0)+(draft.autoPrice?draft.rates.adult*plan.adults:0);
 const ranked=offers.filter(o=>!o.reason).map(o=>({...o,total:Math.round((o.cost+extras)*100)/100})).sort((a,b)=>a.total-b.total);
 const fits=ranked.filter(o=>o.total<=plan.limit);
 const color=palettes[plan.palette];const card=cardLines(plan);
 const age=Number(plan.age);
 const ideas=ageThemes[age<=3?0:age<=6?1:age<=9?2:age<=12?3:4];
 const filtered=providers.filter(p=>(!location||p.locality===location)&&(!filterAge||!age||((p.minAge===null||p.minAge<=age*12+11)&&(p.maxAge===null||p.maxAge>=age*12))));
 useEffect(()=>{
   const id=window.location.hash.slice(1);
   if(!sections.some(([key])=>key===id))return;
   const frame=window.requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));
   return ()=>window.cancelAnimationFrame(frame);
 },[]);
 useEffect(()=>{if(!dirty)return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue="";};window.addEventListener("beforeunload",warn);return()=>window.removeEventListener("beforeunload",warn);},[dirty]);
 async function save(){
   if(!userId||busy)return;setBusy(true);setNotice("");
   const snapshot=JSON.stringify(plan);
   try{const db=createClient();const {data,error:authError}=await db.auth.getUser();if(authError||data.user?.id!==userId)throw new Error("session");const {error}=await db.from("birthday_party_plans").upsert({user_id:userId,plan:JSON.parse(snapshot),updated_at:new Date().toISOString()},{onConflict:"user_id"});if(error)throw error;setSaved(snapshot);setHasSaved(true);setNotice("Planul a fost salvat în cont.");}catch{setNotice("Nu am putut salva. Verifică sesiunea și conexiunea, apoi încearcă din nou.");}finally{setBusy(false);}
 }
 async function remove(){
   if(busy||!window.confirm("Ștergi planul de petrecere și toate datele lui?"))return;setBusy(true);setNotice("");
   try{if(userId&&hasSaved){const db=createClient();const {data,error:authError}=await db.auth.getUser();if(authError||data.user?.id!==userId)throw Error("session");const {error}=await db.from("birthday_party_plans").delete().eq("user_id",userId);if(error)throw error;}const empty=initialPlan();setPlan(empty);setSaved(JSON.stringify(empty));setHasSaved(false);setNotice("Planul a fost șters.");}catch{setNotice("Nu am putut șterge planul. Încearcă din nou.");}finally{setBusy(false);}
 }
 function addGuest(){if(!guest.trim()||plan.guests.length>=100)return;update("guests",[...plan.guests,{name:guest.trim(),status:"Aștept"}]);setGuest("");}
 function addItem(){if(!item.trim()||plan.shopping.length>=100)return;update("shopping",[...plan.shopping,{name:item.trim(),done:false}]);setItem("");}
 async function copyCard(){try{await navigator.clipboard.writeText([card.title,card.subtitle,...card.lines].join("\n"));setCardNotice("Text copiat!");}catch{setCardNotice("Copierea nu este disponibilă. Poți descărca imaginea.");}}
 function downloadCard(){
   const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;const context=canvas.getContext("2d");if(!context){setCardNotice("Imaginea nu a putut fi creată.");return;}const ctx=context;
   ctx.fillStyle=color.bg;ctx.fillRect(0,0,1080,1350);
   ctx.fillStyle=color.secondary;ctx.beginPath();ctx.arc(0,0,240,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(1080,1350,270,0,Math.PI*2);ctx.fill();
   ctx.fillStyle=color.accent;for(let i=0;i<30;i++){const x=(i*173+67)%1080,y=i%2?(i*41)%150:1200+(i*29)%150;ctx.save();ctx.translate(x,y);ctx.rotate(i*.4);ctx.fillRect(-6,-13,12,26);ctx.restore();}
   ctx.strokeStyle=color.accent;ctx.lineWidth=5;ctx.strokeRect(45,45,990,1260);
   ctx.fillStyle=color.ink;ctx.textAlign="center";ctx.textBaseline="top";
   function wrap(txt:string,max:number){const lines:string[]=[];let line="";for(const word of txt.split(/\s+/)){const trial=line?line+" "+word:word;if(ctx.measureText(trial).width<=max){line=trial;continue;}if(line)lines.push(line);line="";for(const char of word){if(ctx.measureText(line+char).width>max){lines.push(line);line="";}line+=char;}}if(line)lines.push(line);return lines;}
   const blocks=[{text:card.title,size:76,bold:true,gap:36},{text:card.subtitle,size:43,bold:true,gap:58},...card.lines.map(line=>({text:line,size:42,bold:false,gap:23}))];
   let scale=1;let prepared:{lines:string[];size:number;bold:boolean;gap:number}[]=[];let height=0;
   for(let i=0;i<15;i++){prepared=blocks.map(b=>{const size=Math.round(b.size*scale);ctx.font=(b.bold?"bold ":"")+size+"px Arial";return{lines:wrap(b.text,870),size,bold:b.bold,gap:b.gap*scale};});height=prepared.reduce((s,b)=>s+b.lines.length*b.size*1.22+b.gap,0);if(height<=1000)break;scale*=.88;}
   let y=(1350-height)/2;for(const b of prepared){ctx.font=(b.bold?"bold ":"")+b.size+"px Arial";for(const line of b.lines){ctx.fillText(line,540,y);y+=b.size*1.22;}y+=b.gap;}
   canvas.toBlob(blob=>{if(!blob){setCardNotice("Imaginea nu a putut fi creată.");return;}const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=plan.cardMode==="invite"?"invitatie-kidscity.png":"felicitare-kidscity.png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);setCardNotice("Imaginea este pregătită pentru descărcare.");},"image/png");
 }
 return <>
 <div className="party-account"><div><strong>{userId?"🔒 Planul tău privat":"🎉 Poți încerca gratuit"}</strong><p>{userId?(dirty?"Ai modificări nesalvate.":hasSaved?"Planul tău este salvat.":"Salvează planul ca să îl poți deschide din cont."):"Intră în cont înainte de a completa planul, dacă vrei să îl păstrezi. În modul vizitator, datele se pierd când părăsești pagina."}</p></div>{userId?<button className="party-primary" type="button" onClick={save} disabled={busy}>{busy?"Se procesează…":"Salvează planul"}</button>:<Link className="party-primary" href="/autentificare">Intră în cont</Link>}{notice&&<p role="status" className="party-notice">{notice}</p>}</div>
 <nav className="party-nav" aria-label="Instrumente petrecere">{sections.map(([id,label])=><a href={"#"+id} key={id}>{label}</a>)}</nav> 
 <section className="party-panel" aria-label="Rezumatul petrecerii" style={{background:"#f3efff"}}>
   <strong style={{fontSize:19}}>Planul tău · {done}/{checklist.length} sarcini bifate</strong>
   <progress style={{width:"100%",accentColor:"#6547c1",display:"block",marginTop:10}} value={done} max={checklist.length}/>
   <p>{t.guests ? t.guests+" participanți estimați" : "Completează numărul de participanți"} · {t.planned?money(t.planned)+" estimat":"Cost de completat"}{plan.limit>0?" din "+money(plan.limit):""}</p>
   <a className="party-primary" href={!plan.children||!plan.place||!plan.date||!plan.age?"#detalii":!plan.children||!plan.limit?"#buget":!plan.place?"#furnizori":!plan.guests.length?"#invitati":"#organizare"}>
    {!plan.children?"Completează numărul de copii":!plan.place?"Alege locația":!plan.date||!plan.age?"Alege data și vârsta":!plan.children||!plan.limit?"Stabilește bugetul și grupul":!plan.place?"Alege locația":!plan.guests.length?"Adaugă invitați":"Verifică lista de sarcini"} →
   </a>
 </section>
 <section className="party-panel" id="detalii"><h2>🎈 Detalii despre petrecere</h2><p>Introdu numărul de copii pentru a vedea prețurile. Alege vârsta și data pentru o estimare mai precisă.</p><div className="party-grid">

 <label>Vârsta sărbătorită<select value={plan.age} onChange={e=>{update("age",e.target.value);setProviderLimit(8);}}><option value="">Alege vârsta</option>{Array.from({length:18},(_,i)=><option key={i} value={i+1}>{i+1} {i===0?"an":"ani"}</option>)}</select></label>
 <label>Data petrecerii<input type="date" value={plan.date} onChange={e=>update("date",e.target.value)}/></label>
 <label>Ora<input type="time" value={plan.time} onChange={e=>update("time",e.target.value)}/></label>
<label>Copii (inclusiv sărbătoritul)<input type="number" inputMode="numeric" min="0" max="500" step="1" value={plan.children||""} onChange={e=>update("children",Math.round(amount(Number(e.target.value),500)))}/></label><label>Adulți estimați<input type="number" inputMode="numeric" min="0" max="500" step="1" value={plan.adults||""} onChange={e=>update("adults",Math.round(amount(Number(e.target.value),500)))}/></label></div>
 <label>Buget maxim pentru petrecere (lei, opțional)<input type="number" min="0" max="1000000" inputMode="decimal" step="0.01" placeholder="Ex. 1500" value={plan.limit||""} onChange={e=>update("limit",amount(Number(e.target.value)))}/></label>
 {plan.children>0&&<section style={{background:"#e6f7ef",padding:14,borderRadius:18,margin:"12px 0"}} aria-label="Prețuri pentru grup">
 <strong aria-live="polite">{ranked.length ? "Estimări pentru "+plan.children+(plan.children===1?" copil":" copii")+" · de la "+money(ranked[0].total) : "Nu avem pachete cu tarif pentru acest grup. Poți introduce un tarif propriu."}</strong>
 {!plan.age&&<p>Alege vârsta pentru a exclude pachetele nepotrivite.</p>}
 {plan.limit>0&&ranked.length>0&&<p>{fits.length ? "În buget · "+fits.length+" din "+ranked.length : "Cel mai mic total depășește bugetul cu "+money(ranked[0].total-plan.limit)}</p>}
 {chosen?.reason&&<p role="status">{chosen.label} · {chosen.reason}. Alege un pachet compatibil.</p>}
 {active&&<p role="status">În plan · {active.label} · {money(active.cost)} pentru pachet</p>}

 <p>{plan.date?plan.date.split("-").reverse().join("."):weekend?"Vineri–duminică":"Luni–joi"} · {extras>0?"Totalurile includ "+money(extras)+" în plus față de pachet.":"Consumul adulților și alte cheltuieli se adaugă separat."} Confirmă tarifele cu locația.</p>
 {ranked.slice().sort((a,b)=>chosen?.reason ? Number(b.place===chosen.place)-Number(a.place===chosen.place) : 0).map(o=><div key={o.label} style={{padding:"10px 0",borderTop:"1px solid #bddcd0"}}>
 <strong>{o.label} · {money(o.total)}</strong>
 {extras>0&&<div>Pachet · {money(o.cost)}</div>}
 {plan.limit>0&&<div>{o.total<=plan.limit?"Rămân "+money(plan.limit-o.total):"Peste buget cu "+money(o.total-plan.limit)}</div>}
 <details><summary style={{cursor:"pointer",padding:"8px 0"}}>Ce include?</summary>{o.detail} <a href={o.url} target="_blank" rel="noopener noreferrer">Oferta locației ↗</a></details>
 <button type="button" aria-label={(plan.offer===o.label?"În plan · ":"Alege pachetul · ")+o.label} className="party-chip" disabled={plan.offer===o.label} onClick={()=>choose(o.place,o.label)}>{plan.offer===o.label?"✓ În plan":"Alege pachetul"}</button></div>)}
 <a href="#buget">Modifică cheltuielile ↓</a>
 </section>}
 <label>Locație și pachet<select style={{width:"100%",maxWidth:"100%"}} value={chosen?.label||(!plan.place?"":venues.includes(plan.place)&&!matchPlace(plan.place).length?"v:"+plan.place:"custom")} onChange={e=>{
 const v=e.target.value;
 if(v==="custom"||!v){choose("");return;}
 const item=offers.find(o=>o.label===v);
 choose(item?.place??v.slice(2),item?.label);
 }}>
 <option value="">Alege un pachet sau scrie locația mai jos</option>
 <optgroup label="Cu estimare automată">{offers.map(o=><option disabled={!!o.reason && plan.children>0} key={o.label} value={o.label}>{o.label}{plan.children?" · "+(o.reason||money(o.cost)):""}</option>)}</optgroup>
 <optgroup label="Tarif la cerere">{venues.filter(n=>!matchPlace(n).length).map(n=><option key={n} value={"v:"+n}>{n}</option>)}</optgroup>
 <option value="custom">Altă locație / tarif propriu</option></select></label>
 {!chosen&&<label>Locație pentru invitație<input maxLength={120} value={plan.place} onChange={e=>{if(plan.kibo)update("kibo",false);update("place",e.target.value)}} onBlur={()=>{if(matchPlace(plan.place.trim()).length&&!plan.autoPrice&&!plan.budget[0].planned)choose(plan.place.trim())}} placeholder="Ex. acasă sau altă adresă"/></label>}
 <div style={{background:"#f3efff",borderRadius:16,padding:14,margin:"12px 0"}}>
  {plan.date?<p>Tarife pentru {plan.date.split("-").reverse().join(".")} · <a href="#detalii">Schimbă data</a></p>:<label>Zi orientativă<select value={weekend?"1":"0"} onChange={e=>update("weekday",e.target.value==="0")}><option value="0">Luni – joi</option><option value="1">Vineri – duminică</option></select></label>}
 <div role="status" style={{marginTop:8}}>
 {!plan.children?<strong>Introdu numărul de copii pentru estimare.</strong>:chosen?.reason?<strong>{chosen.reason} · Alege alt pachet sau schimbă grupul.</strong>:!plan.offer&&!plan.autoPrice&&!plan.budget[0].planned?<strong>{plan.place?"Fără tarif automat. Completează prețul primit de la locație.":"Alege o locație. Prețurile din listă sunt pentru grupul tău."}</strong>:<>
 <strong style={{fontSize:21,color:"#54399d"}}>Total estimat · {t.planned?money(t.planned):"Completează tariful"}</strong>
 {active&&<div>{active.included===24?"Preț fix pentru grup":plan.kibo&&plan.children<10?plan.children+" × 110 lei":active.base?money(active.base)+" + "+Math.max(0,plan.children-active.included)+" × "+money(active.extra):plan.children+" × "+money(active.extra)} = {money(active.cost)}</div>}
 {plan.adults>0&&<div>{plan.rates.adult&&plan.autoPrice?plan.adults+" adulți × "+money(plan.rates.adult):"Consumul adulților se adaugă separat."}</div>}
 {plan.limit>0&&<div>{t.remaining<0?"Peste buget cu ":"Buget rămas · "}{money(Math.abs(t.remaining))}</div>}
 </>}
 </div>
 {chosen&&<p>{chosen.detail} <a href={chosen.url} target="_blank" rel="noopener noreferrer">Verifică oferta ↗</a></p>}
 <small>Include doar costurile introduse. Confirmă tariful și disponibilitatea cu locația.</small>
 <p><a href="#buget">Buget și cheltuieli suplimentare ↓</a></p>
 </div><div className="party-grid"> <label>Prenume sau poreclă (opțional)<input maxLength={60} value={plan.name} onChange={e=>update("name",e.target.value)} placeholder="Ex. Alex"/></label>
 <label>Tematică<input maxLength={80} value={plan.theme} onChange={e=>update("theme",e.target.value)} placeholder="Alege sau scrie o tematică"/></label></div>
 <details><summary style={{cursor:"pointer",padding:"12px 0",fontWeight:800}}>✨ Idei de tematici {age?"pentru "+age+(age===1?" an":" ani"):"pe vârste"}</summary>
 {(age?[ideas]:ageThemes).map(group=><div key={group.label} className="party-themes"><strong>{group.label}</strong><div>{group.themes.map(theme=><button type="button" key={theme} aria-pressed={plan.theme===theme} className="party-chip" onClick={()=>update("theme",theme)}>{theme}</button>)}</div></div>)}</details></section>
 <section className="party-panel" id="buget"><h2>💰 Calculator de buget</h2><p><a href="#detalii">Modifică grupul și locația ↑</a> Lista de confirmări se ține separat.</p><div className="party-grid"><label>Buget maxim (lei)<input type="number" min="0" max="1000000" step="0.01" value={plan.limit||""} onChange={e=>update("limit",amount(Number(e.target.value)))}/></label></div>
 <div style={{background:"#f3efff",borderRadius:16,padding:14,marginBottom:14}}>
 <h3 style={{marginTop:0}}>Compară pachetele pentru {plan.children||12} copii</h3>
 {!plan.children&&<p>Exemplu pentru 12 copii. Completează numărul de copii ca să aplici oferta.</p>}
 {plan.date?<p>Tarife pentru {plan.date.split("-").reverse().join(".")} · <a href="#detalii">Schimbă data</a></p>:<label>Zi orientativă<select value={weekend?"1":"0"} onChange={e=>update("weekday",e.target.value==="0")}><option value="0">Luni – joi</option><option value="1">Vineri – duminică</option></select></label>}
 <details><summary style={{cursor:"pointer",padding:"12px 0",fontWeight:800}}>Vezi tarifele · Animus Arena, KidsPark, Noso, Camelot și Zero Gravity</summary><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,215px),1fr))",gap:10,marginTop:12}} aria-live="polite">
 {partyOffers(plan.children||12,age,plan.date,weekend,plan.adults).map(o=><article key={o.label} style={{padding:14,background:"white",borderRadius:14}}>
 <strong>{o.label}</strong>
 <div style={{fontWeight:800,fontSize:19,color:"#54399d",marginTop:6}}>{o.reason||money(o.cost)}</div>
 <small>{o.included===24?"800 lei / grup":o.included===10?"Sub 10 copii · 110 lei/copil. 10 copii · 1.000 lei, apoi 95 lei/copil în plus.":o.base?money(o.base)+" pentru până la 15 copii + 50 lei/copil în plus":money(o.extra)+" / copil"}</small>
 <p>{o.detail}</p>
 <a href={o.url} target="_blank" rel="noopener noreferrer">Tarif la furnizor ↗</a>
 {!o.reason&&plan.children>0&&<div style={{marginTop:12}}><button type="button" className="party-secondary" onClick={()=>{

 choose(o.place,o.label);document.getElementById("detalii")?.scrollIntoView();
 }}>Aplică în buget</button></div>}
 </article>)}
 </div>
 </details><p>Estimări pentru pachetul copiilor, fără consumul adulților și alte opțiuni. Verifică prețul și disponibilitatea înainte de rezervare.</p>

 </div>
 <div id="auto-package" style={{background:"#fff3df",padding:14,borderRadius:16,marginBottom:14}}>
 {plan.offer?<><p>{chosen?.label} · {chosen?.reason||"Tarif actualizat automat"}</p><button className="party-chip" type="button" onClick={manual}>Introdu tarife proprii</button></>:<> <label className="party-check"><input type="checkbox" checked={plan.autoPrice} onChange={e=>update("autoPrice",e.target.checked)}/> Calculează automat pachetul locației</label></>}
 {plan.autoPrice && (!plan.offer||active) && <>
 {!plan.offer&&plan.kibo&&<p>Tarif KidsPark Kibo activ. <button className="party-chip" type="button" onClick={()=>update("kibo",false)}>Treci la tarife personalizate</button></p>}
 <p>Folosește prețurile din oferta primită. Pentru tarif per copil lasă primele două câmpuri la zero. Suma manuală pentru locație revine dacă debifezi opțiunea.</p>
 <div className="party-grid">{rateKeys.map((key,i)=><label key={key}>{["Pachet de bază (lei)","Copii incluși în pachet","Lei / copil suplimentar","Lei / adult"][i]}
 <input type="number" placeholder="0" min={0} max={i===1?500:1000000} readOnly={(!!plan.offer||!!plan.kibo)&&i!==3} step={i===1?1:0.01} value={plan.rates[key]||""} onChange={e=>update("rates",{...plan.rates,[key]:i===1?Math.floor(amount(Number(e.target.value),500)):amount(Number(e.target.value))})}/></label>)}</div>
 <strong aria-live="polite">Pachet estimat · {money(packageCost(plan))}</strong>
 <p>{plan.kibo&&plan.children<10?plan.children+" copii × 110 lei":money(plan.rates.base)+" + "+Math.max(0,plan.children-plan.rates.included)+" copii × "+money(plan.rates.extra)} + {plan.adults} adulți × {money(plan.rates.adult)}</p>
 <small>Lasă goale categoriile deja incluse în pachet pentru a evita dublarea costurilor.</small>
 </>}
 </div>
 <div className="party-budget-header"><strong>Categorie</strong><strong>Estimat (lei)</strong><strong>Real (lei)</strong></div>{budgetCategories.map((cat,i)=><div className="party-budget-row" key={cat}><span>{cat}</span>{(["planned","actual"] as const).map(field=><input key={field} aria-label={cat+" "+(field==="planned"?"estimat":"real")} type="number" min="0" max="1000000" step="0.01" readOnly={plan.autoPrice&&i===0&&field==="planned"} value={plan.autoPrice&&i===0&&field==="planned"?packageCost(plan):plan.budget[i][field]||""} placeholder="0" onChange={e=>update("budget",plan.budget.map((b,j)=>j===i?{...b,[field]:amount(Number(e.target.value))}:b))}/>)}</div>)}
 <div className="party-stats" aria-live="polite"><div><small>{plan.offer&&!active?"Subtotal fără locație":"Total estimat"}</small><strong>{t.planned?money(t.planned):"—"}</strong></div><div><small>Total cheltuit</small><strong>{money(t.actual)}</strong></div>{plan.limit>0&&<div><small>{t.remaining<0?"Depășire estimată":"Disponibil estimat"}</small><strong className={t.remaining<0?"party-red":""}>{money(Math.abs(t.remaining))}</strong></div>}<div><small>Cost estimat / invitat</small><strong>{t.guests?money(t.perGuest):"—"}</strong></div></div>{plan.limit>0&&t.actual>plan.limit&&<p role="status" className="party-red">Cheltuielile reale depășesc bugetul cu {money(t.actual-plan.limit)}</p>}</section>
 <section className="party-panel" id="invitati"><h2>👥 Lista invitaților</h2><p>Notează prenume sau inițiale, fără adrese, telefoane ori alte date de contact.</p><div className="party-entry"><input aria-label="Invitat" placeholder="Prenume sau inițiale" maxLength={60} value={guest} onChange={e=>setGuest(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addGuest();}}/><button className="party-primary" type="button" disabled={!guest.trim()||plan.guests.length>=100} onClick={addGuest}>Adaugă</button></div>
 <p><strong>{plan.guests.filter(g=>g.status==="Confirmat").length}</strong> confirmați · {plan.guests.filter(g=>g.status==="Aștept").length} în așteptare · {plan.guests.filter(g=>g.status==="Nu vine").length} nu vin</p>
 {plan.guests.map((g,i)=><div className="party-list-row" key={i}><span>{g.name}</span><select aria-label={"Stare invitat "+g.name} value={g.status} onChange={e=>update("guests",plan.guests.map((v,j)=>j===i?{...v,status:e.target.value as Guest["status"]}:v))}><option>Aștept</option><option>Confirmat</option><option>Nu vine</option></select><button title="Elimină" aria-label={"Elimină "+g.name} className="party-remove" type="button" onClick={()=>update("guests",plan.guests.filter((_,j)=>i!==j))}>×</button></div>)}
 </section>
 <section className="party-panel" id="furnizori"><h2>📍 Locații și furnizori KidsCity</h2><p>Furnizorii selectați rămân în plan. Verifică pachetul ales în Detalii. Selecția nu face o rezervare.</p><div className="party-grid">{partyDirectory.map(s=>{const venue=s.id==="locatii";const selected=venue?plan.place:plan.services[s.id]||"";const choice=s.providers.find(([name])=>name===selected);return <div key={s.id}><label>{s.icon} {s.title}<select value={selected} onChange={e=>venue?choose(e.target.value):update("services",{...plan.services,[s.id]:e.target.value})}><option value="">Alege sau lasă liber</option>{selected&&!choice&&<option value={selected}>{selected}</option>}{s.providers.map(([name])=><option key={name}>{name}</option>)}</select></label>{choice&&<><p>{choice[1]}</p><a href={choice[2]} target="_blank" rel="noopener noreferrer">Contact și ofertă ↗</a></>}</div>})}</div><a href="#buget" className="party-secondary">Completează costurile ↑</a><h3>Alte opțiuni din catalog</h3><p>Explorează opțiuni din catalogul existent. Confirmă direct disponibilitatea, vârsta recomandată și tarifele.</p><div className="party-grid"><label>Localitate<select value={location} onChange={e=>{setLocation(e.target.value);setProviderLimit(8);}}><option value="">Toate localitățile</option>{Array.from(new Set(providers.map(p=>p.locality))).sort((a,b)=>a.localeCompare(b,"ro")).map(l=><option key={l}>{l}</option>)}</select></label><label className="party-check"><input type="checkbox" checked={!!age&&filterAge} disabled={!age} onChange={e=>{setFilterAge(e.target.checked);setProviderLimit(8);}}/> Arată opțiuni compatibile cu vârsta (unde există informații)</label></div>
 <div className="party-providers">{filtered.slice(0,providerLimit).map(p=><article key={p.slug}><h3>{p.name}</h3><small>📍 {p.locality}</small><p>{p.description}</p><Link className="party-secondary" target="_blank" rel="noopener noreferrer" href={"/furnizori/"+p.slug}>Vezi profilul →</Link><button className="party-chip" type="button" aria-pressed={plan.place===p.name} onClick={()=>choose(p.name)}>{plan.place===p.name?"✓ Adăugat la plan":"Folosește ca locație"}</button></article>)}</div>
 {!filtered.length&&<p>Nu avem rezultate pentru această selecție. Consultă catalogul complet.</p>}{filtered.length>providerLimit&&<button className="party-secondary" type="button" onClick={()=>setProviderLimit(v=>v+8)}>Vezi mai multe ({filtered.length-providerLimit})</button>}
 <div className="party-nav">{[["locatii","🎈 Toate locațiile"],["animatori","🎭 Animatori"],["torturi","🧁 Torturi"],["decoruri","🎀 Decoruri"],["fotografi","📷 Fotografi"]].map(([id,label])=><Link key={id} target="_blank" rel="noopener noreferrer" href={"/aniversari?cat="+id+"#alegere"}>{label}</Link>)}</div>
 </section>
 <section className="party-panel" id="organizare"><h2>✅ Organizare</h2><p>{done} din {checklist.length} pregătiri finalizate</p><progress value={done} max={checklist.length} aria-label="Progres organizare"/>{checklist.map((task,i)=><label className={"party-check party-task"+(plan.done[i]?" party-done":"")} key={task}><input type="checkbox" checked={plan.done[i]} onChange={e=>update("done",plan.done.map((v,j)=>j===i?e.target.checked:v))}/>{task}</label>)}
 <h3>🛒 Listă de cumpărături</h3><div className="party-entry"><input aria-label="Articol de cumpărat" placeholder="Ex. lumânări" maxLength={80} value={item} onChange={e=>setItem(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addItem();}}/><button className="party-primary" type="button" disabled={!item.trim()||plan.shopping.length>=100} onClick={addItem}>Adaugă</button></div>{plan.shopping.map((s,i)=><div className="party-list-row" key={i}><label className={"party-check"+(s.done?" party-done":"")}><input type="checkbox" checked={s.done} onChange={e=>update("shopping",plan.shopping.map((v,j)=>j===i?{...v,done:e.target.checked}:v))}/>{s.name}</label><button aria-label={"Elimină "+s.name} className="party-remove" type="button" onClick={()=>update("shopping",plan.shopping.filter((_,j)=>i!==j))}>×</button></div>)}</section>
 <section className="party-panel" id="invitatie"><h2>💌 Invitații și felicitări digitale</h2><p>Creează gratuit o imagine personalizată, direct în KidsCity. Poți distribui PNG-ul prin WhatsApp sau email; KidsCity nu trimite automat nimic.</p><div className="party-grid"><label>Tip de design<select value={plan.cardMode} onChange={e=>update("cardMode",e.target.value==="greeting"?"greeting":"invite")}><option value="invite">Invitație de aniversare</option><option value="greeting">Felicitare „La mulți ani”</option></select></label><label>Paletă de culori<select value={plan.palette} onChange={e=>update("palette",Number(e.target.value))}>{palettes.map((p,i)=><option key={p.name} value={i}>{p.name}</option>)}</select></label></div><label>Mesaj personalizat<textarea maxLength={220} rows={3} value={plan.cardMode==="greeting"?plan.greeting:plan.message} onChange={e=>plan.cardMode==="greeting"?update("greeting",e.target.value):update("message",e.target.value)}/></label>
 <div className="party-card" style={{background:color.bg,color:color.ink,borderColor:color.accent,boxShadow:"inset 0 0 0 9px "+color.secondary}}><div className="party-card-ornament" style={{color:color.accent}}>✦ &nbsp; ✧ &nbsp; ✦</div><h3>{card.title}</h3><strong>{card.subtitle}</strong>{card.lines.map((l,i)=><p key={i}>{l}</p>)}<div className="party-card-ornament" style={{color:color.accent}}>✧ &nbsp; ✦ &nbsp; ✧</div></div>
 <div className="party-actions"><button className="party-primary" type="button" onClick={downloadCard}>⬇ Descarcă imaginea PNG</button><button className="party-secondary" type="button" onClick={copyCard}>Copiază textul</button>{typeof navigator!=="undefined"&&typeof navigator.share==="function"&&<button type="button" className="party-primary" onClick={async()=>{try{await navigator.share({text:[card.title,card.subtitle,...card.lines].join("\n")})}catch(err){if(!(err instanceof Error&&err.name==="AbortError"))setCardNotice("Poți copia textul și îl poți trimite din WhatsApp.")}}}>Distribuie textul</button>}</div>{cardNotice&&<p role="status">{cardNotice}</p>}<small>Pentru WhatsApp, copiază textul sau alege aplicația din meniul de distribuire al telefonului. Distribuie locația și detaliile doar persoanelor invitate. Imaginea este generată pe dispozitivul tău.</small>
 </section>
 <div className="party-account"><div><strong>{dirty?"Modificări nesalvate":hasSaved?"Planul tău este salvat":"Gata pentru următoarea etapă?"}</strong><p>{userId?"Revino oricând din Contul meu.":"Autentifică-te pentru un plan salvat în cont."}</p></div>{userId?<button className="party-primary" type="button" disabled={busy} onClick={save}>Salvează planul</button>:<Link className="party-primary" href="/autentificare">Intră în cont</Link>}{notice&&<p role="status" className="party-notice">{notice}</p>}<button type="button" className="party-delete" disabled={busy} onClick={remove}>Șterge planul</button></div>
 </>;
}
