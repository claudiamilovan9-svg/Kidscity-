"use client";
import LocalText from "@/components/local-text";
import dynamic from "next/dynamic";
const BusolaResults = dynamic(() => import("@/components/busola-results"), { ssr: false, loading: () => <p role="status">Căutăm în KidsCity…</p> });
import {useMemo,useState,useRef,useEffect} from "react";
import Link from "next/link";
const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const suggestions=["Pictură","Patinoar","Piscină","Parc de aventură","Plimbări cu ponei","Pian","Petreceri pentru copii","Înot","Fotbal","Dans","Balet","Robotică","Teatru","Canto","Chitară","Engleză","Germană","Franceză","Tenis","Gimnastică","Karate","Judo","Baschet","Volei","Ateliere creative","Modelaj","Desen","Cinema","Locuri de joacă","Excursii","Safari","Capibara","Grădiniță","Afterschool","Șah","Programare","Echitație","Muzică","Spectacole","Gratuit","Weekend"];
const towns=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda","Chișoda","Moșnița Veche","Giarmata","Săcălaz"];
function interpret(q:string){
 let term=normalize(q).replace(/\b(innot|innotul|inotul|swimming)\b/g,"inot").replace(/\b(pictura|pictat|picturi)\b/g,"pictura").replace(/\b(robotica|robotii|roboti)\b/g,"robotica").replace(/\b(gaseste|cursuri|curs|lectii|lectie|antrenamente|antrenament|aproape de mine|in apropierea mea|in apropiere|as vrea|caut|vreau)\b/g," ").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
 const town=towns.find(t=>new RegExp("\\b"+normalize(t)+"\\b").test(term));
 if(town)term=term.replace(normalize(town),"");
 const age=term.match(/\b(\d{1,2})\s*ani?\b/);
 if(age)term=term.replace(age[0],"");
 const budget=term.match(/\b(?:(?:sub|pana la|maxim|max|buget)\s*)?(\d+)\s*(?:lei|ron)\b/);
 if(budget)term=term.replace(budget[0],"");
 const free=/\b(gratuit\w*|gratis|intrare libera)\b/.test(term);
 const period=/\b(?:joaca|playgrounds?)\b/.test(term)?"":/\bweekend\b/.test(term)?"weekend":/\bmaine\b/.test(term)?"tomorrow":/\b(astazi|azi)\b/.test(term)?"today":"";
 const travel=/\b(safari|capibara|capybara|ungaria|serbia|excursii|aquapark)\b/.test(term);
 const cinema=/\b(cinema|film|filme)\b/.test(term);
 term=term.replace(/\b(gratuit\w*|gratis|intrare libera|weekend|maine|astazi|azi|pentru|copilul|copilului|copil|copiii|copii|familie|de|in|la|cu|unde|mergem|pot|merge|activitati|eveniment|evenimente|ce|facem)\b/g," ").replace(/\b(innot|swimming)\b/g,"inot").replace(/\b(football|soccer)\b/g,"fotbal").replace(/\s+/g," ").trim();
 if(/\b(?:joaca|playgrounds?)\b/.test(term)){
   term=term.replace(/\bindoor\b/g,"interior").replace(/\b(outdoor|aer liber)\b/g,"exterior").replace(/\bplaygrounds?\b/g,"locuri joaca");
   if(/^joaca\b/.test(term))term="locuri "+term;
 }
 const setting=/\bjoaca\b/.test(term)?term.match(/\b(interior|exterior)\b/)?.[1]:undefined;
 const distance=travel?term.match(/\b(\d+)\s*km\b/)?.[1]:undefined;
 if(setting)term=term.replace(setting,"").trim();
 if(distance)term=term.replace(/\b\d+\s*km\b/,"").trim();
 const p=new URLSearchParams();if(term)p.set("q",term);if(town)p.set("locality",town);if(age&&Number(age[1])<=18)p.set("exactAge",age[1]);if(budget)p.set("maxPrice",budget[1]);if(free)p.set("free","1");if(period)p.set("period",period);
 const activityParams=new URLSearchParams(p);
 if(setting)activityParams.set("playType",setting==="interior"?"indoor":"outdoor");
 const activitySuffix=activityParams.toString()?"?"+activityParams.toString():"";
 const suffix=p.toString()?"?"+p.toString():"";
 const raw=normalize(q);
 const kind=cinema?"cinema":travel?"trip":/\b(joaca|playground)\b/.test(term)?"play":period||/\b(eveniment|evenimente|spectacol|spectacole|festival|concert|turneu)\b/.test(raw)?"events":/\b(?:cursuri|curs|lectii|lectie|antrenamente|antrenament)\b/.test(raw)||/^(sah|inot|dans|pictura|fotbal|robotica|balet|karate|tenis|pian|gimnastica|judo|baschet|volei|modelaj|desen|programare|echitatie|muzica|engleza|vioara|chitara|handbal|scrima|patinaj)$/.test(term)?"course":"general";
 const label=term.split(" ").map(w=>[...suggestions,"Chitară","Vioară","Engleză","Scrimă","Călărie","Schi","Știință","Științe","Începători"].find(t=>normalize(t)===w)?.toLowerCase()||q.toLowerCase().split(/[^\p{L}\p{N}]+/u).find(t=>normalize(t)===w)||w).join(" ");
 return {setting,distance,kind,label,town,age:age?.[1],budget:budget?.[1],free,period,term,links:[{name:"Cursuri și activități",href:(/\b(?:loc(?:uri)? joaca|spati(?:u|i) joaca|playgrounds?)\b/.test(term)?"/locuri-de-joaca":"/activitati")+activitySuffix},{name:"Evenimente",href:"/evenimente"+suffix},{name:"Cinema",href:"/cinema-pentru-copii"+suffix},{name:"Weekend în familie",href:"/weekend"+suffix}].sort((a,b)=>Number(b.name===(travel?"Weekend în familie":cinema?"Cinema":period?"Evenimente":"Cursuri și activități"))-Number(a.name===(travel?"Weekend în familie":cinema?"Cinema":period?"Evenimente":"Cursuri și activități")))};
}
export default function BusolaKidsCity(){const [query,setQuery]=useState("");const [suggestOpen,setSuggestOpen]=useState(false);const matches=useMemo(()=>{const q=normalize(query.trim());const last=q.split(/\s+/).pop()??"";return last?suggestions.filter(t=>normalize(t).startsWith(last)).slice(0,7):[];},[query]);const [gps,setGps]=useState<{lat:number;lon:number;accuracy:number}|null>(null);const [gpsStatus,setGpsStatus]=useState("");const [locating,setLocating]=useState(false);const requestId=useRef(0);function locate(){if(!navigator.geolocation){setGpsStatus("Locația nu este disponibilă. Alege localitatea manual.");return;}const id=++requestId.current;setLocating(true);setGpsStatus("");setGps(null);navigator.geolocation.getCurrentPosition(p=>{if(id!==requestId.current)return;setGps({lat:p.coords.latitude,lon:p.coords.longitude,accuracy:p.coords.accuracy});setLocating(false);setGpsStatus("Locație disponibilă. Coordonatele furnizorilor sunt încă în curs de completare; alege localitatea pentru rezultate.");},()=>{if(id!==requestId.current)return;setLocating(false);setGpsStatus("Nu am putut accesa locația. Verifică permisiunile sau alege localitatea manual.");},{enableHighAccuracy:false,timeout:12000,maximumAge:0});}const [submitted,setSubmitted]=useState<string|null>(null);const [scrollRequest,setScrollRequest]=useState(0);const result=useMemo(()=>interpret(submitted??""),[submitted]);function syncQuick(q:string){
 const top=document.getElementById("kc-home-query");
 if(top instanceof HTMLInputElement)top.value=q;
}
function submitSearch(q:string){syncQuick(q);setSubmitted(q);setSuggestOpen(false);setScrollRequest(n=>n+1);}
useEffect(()=>{
  function quickSearch(event:Event){
    if(!(event instanceof CustomEvent) || typeof event.detail!=="string")return;
    const term=event.detail.trim();
    if(!term)return;
    setQuery(term);
    submitSearch(term);
  }
  window.addEventListener("kidscity-search",quickSearch);
  return ()=>window.removeEventListener("kidscity-search",quickSearch);
},[]);
useEffect(()=>{if(!scrollRequest)return;const frame=requestAnimationFrame(()=>document.getElementById("busola-results")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"}));return()=>cancelAnimationFrame(frame);},[scrollRequest]);const hasResults=submitted!==null;
 const info=useMemo(()=>interpret(query),[query]);
 const dated=["events","cinema"].includes(result.kind);
 const course=result.kind==="course";
 const heading=result.kind==="play"?"Locuri de joacă":course?"Cursuri"+(result.label?" de "+result.label:""):result.kind==="events"?"Evenimente"+(result.label?" · "+result.label:""):result.label?result.label.charAt(0).toUpperCase()+result.label.slice(1):"Rezultate";
 const ageText=result.age?result.age+(result.age==="1"?" an":" ani"):"";
 const periodName=(p:string)=>p==="today"?"Astăzi":p==="tomorrow"?"Mâine":p==="weekend"?"Weekend":"";
 function editSearch(clear=false){
 if(clear){setSubmitted(null);setQuery("");syncQuick("");}
 const input=document.getElementById("busola-query");
 if(input instanceof HTMLInputElement){
   input.focus({preventScroll:true});
   input.select();
   input.scrollIntoView({block:"center",behavior:"instant"});
 }
 setSuggestOpen(false);
}
function removeFilter(field:string){
 const form=document.getElementById("busola-filters");
 if(!(form instanceof HTMLFormElement))return;
 form.reset();
 const data=new FormData(form);
 data.set(field,"");
 applyFilters(data);
}
function applyFilters(data:FormData){
   const age=data.get("age")??info.age,price=data.get("price")??(info.free?"0":info.budget);
   const q=[info.kind==="course"?"cursuri":info.kind==="events"?"evenimente":"",info.kind==="play"?info.label.replace("locuri joacă","locuri de joacă"):info.label,data.get("setting"),data.get("distance")?data.get("distance")+" km":"",age?age+" ani":"",data.get("town")??info.town,price==="0"?"gratuit":price?"maxim "+price+" lei":"",data.get("date")||(!data.has("date")?periodName(info.period):"")].filter(Boolean).join(" ");
   if(!q){editSearch(true);return;}
   setQuery(q);submitSearch(q);
 }
 return <section className="section" aria-labelledby="busola-title"><div style={{background:"#f5f2ff",borderRadius:24,padding:20}}><div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}><img src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20720%20620%22%20role%3D%22img%22%20aria-labelledby%3D%22title%20desc%22%3E%0A%20%20%3Ctitle%20id%3D%22title%22%3EBusol%C4%83%20elegant%C4%83%20%C3%AEn%20nuan%C8%9Be%20pastelate%3C%2Ftitle%3E%0A%20%20%3Cdesc%20id%3D%22desc%22%3EO%20busol%C4%83%20delicat%C4%83%2C%20cu%20cadran%20crem%2C%20margini%20aurii%20%C8%99i%20accente%20pastelate%20de%20lavand%C4%83%2C%20roz%20%C8%99i%20ment%C4%83.%3C%2Fdesc%3E%0A%20%20%3Cdefs%3E%0A%20%20%20%20%3CradialGradient%20id%3D%22halo%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f6eefa%22%20stop-opacity%3D%22.9%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f6eefa%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%0A%20%20%20%20%3ClinearGradient%20id%3D%22metal%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23fff4d9%22%2F%3E%3Cstop%20offset%3D%22.45%22%20stop-color%3D%22%23c9a96e%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff0cc%22%2F%3E%3C%2FlinearGradient%3E%0A%20%20%20%20%3ClinearGradient%20id%3D%22face%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23fffefa%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23f5f0e8%22%2F%3E%3C%2FlinearGradient%3E%0A%20%20%20%20%3ClinearGradient%20id%3D%22needle%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%220%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%23d9a7c7%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%239d91c7%22%2F%3E%3C%2FlinearGradient%3E%0A%20%20%20%20%3Cfilter%20id%3D%22shadow%22%20x%3D%22-30%25%22%20y%3D%22-30%25%22%20width%3D%22160%25%22%20height%3D%22170%25%22%3E%3CfeDropShadow%20dx%3D%220%22%20dy%3D%2218%22%20stdDeviation%3D%2218%22%20flood-color%3D%22%239a8ba8%22%20flood-opacity%3D%22.18%22%2F%3E%3C%2Ffilter%3E%0A%20%20%3C%2Fdefs%3E%0A%20%20%3Cellipse%20cx%3D%22360%22%20cy%3D%22320%22%20rx%3D%22300%22%20ry%3D%22270%22%20fill%3D%22url(%23halo)%22%2F%3E%0A%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22310%22%20r%3D%22224%22%20fill%3D%22%23d8cce8%22%20opacity%3D%22.16%22%2F%3E%0A%20%20%3Cg%20filter%3D%22url(%23shadow)%22%20transform%3D%22rotate(-8%20360%20310)%22%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22310%22%20r%3D%22194%22%20fill%3D%22url(%23metal)%22%2F%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22310%22%20r%3D%22183%22%20fill%3D%22url(%23face)%22%20stroke%3D%22%23b99b69%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22310%22%20r%3D%22166%22%20fill%3D%22none%22%20stroke%3D%22%23e8dcc7%22%20stroke-width%3D%221.5%22%2F%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22310%22%20r%3D%22151%22%20fill%3D%22none%22%20stroke%3D%22%23d9cbb6%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%20%20%3Cg%20stroke%3D%22%23b9a98f%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M360%20151v15%20M360%20454v15%20M201%20310h15%20M504%20310h15%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M247%20197l11%2011%20M462%20412l11%2011%20M473%20197l-11%2011%20M258%20412l-11%2011%22%20opacity%3D%22.8%22%2F%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%3Cg%20fill%3D%22%23a99b87%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2217%22%20text-anchor%3D%22middle%22%3E%0A%20%20%20%20%20%20%3Ctext%20x%3D%22360%22%20y%3D%22140%22%3EN%3C%2Ftext%3E%3Ctext%20x%3D%22360%22%20y%3D%22493%22%3ES%3C%2Ftext%3E%3Ctext%20x%3D%22188%22%20y%3D%22316%22%3EW%3C%2Ftext%3E%3Ctext%20x%3D%22532%22%20y%3D%22316%22%3EE%3C%2Ftext%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%3Cg%20transform%3D%22translate(360%20310)%22%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M0-125%20L25%200%20L0%20125%20L-25%200Z%22%20fill%3D%22%23e8dff0%22%20opacity%3D%22.75%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M0-125%20L25%200%20L0%200Z%22%20fill%3D%22url(%23needle)%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M0-125%20L-25%200%20L0%200Z%22%20fill%3D%22%23e7b9c9%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M0%20125%20L25%200%20L0%200Z%22%20fill%3D%22%23b8d9d0%22%2F%3E%0A%20%20%20%20%20%20%3Cpath%20d%3D%22M0%20125%20L-25%200%20L0%200Z%22%20fill%3D%22%23d9cce9%22%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20r%3D%2213%22%20fill%3D%22url(%23metal)%22%20stroke%3D%22%23b99b69%22%20stroke-width%3D%222%22%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20r%3D%224%22%20fill%3D%22%239b8aa9%22%2F%3E%0A%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%3Ccircle%20cx%3D%22360%22%20cy%3D%22310%22%20r%3D%22194%22%20fill%3D%22none%22%20stroke%3D%22%23fff8e8%22%20stroke-width%3D%223%22%20opacity%3D%22.9%22%2F%3E%0A%20%20%3C%2Fg%3E%0A%20%20%3Cg%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.75%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M127%20155c-18-20-16-42%202-55%2019%2013%2021%2035%202%2055-2%203-3%203-4%200Z%22%20fill%3D%22%23d9cde9%22%20stroke%3D%22none%22%2F%3E%0A%20%20%20%20%3Cpath%20d%3D%22M584%20420c-15-17-13-36%202-47%2016%2011%2018%2030%202%2047-2%202-3%202-4%200Z%22%20fill%3D%22%23c6e2d9%22%20stroke%3D%22none%22%2F%3E%0A%20%20%20%20%3Cpath%20d%3D%22M558%20145c-10-12-9-25%201-33%2011%208%2012%2021%201%2033-1%202-1%202-2%200Z%22%20fill%3D%22%23f0d2dc%22%20stroke%3D%22none%22%2F%3E%0A%20%20%3C%2Fg%3E%0A%20%20%3Cg%20fill%3D%22%23c5a978%22%20opacity%3D%22.7%22%3E%3Ccircle%20cx%3D%22154%22%20cy%3D%22430%22%20r%3D%223%22%2F%3E%3Ccircle%20cx%3D%22570%22%20cy%3D%22250%22%20r%3D%223%22%2F%3E%3Ccircle%20cx%3D%22220%22%20cy%3D%22115%22%20r%3D%222.5%22%2F%3E%3Ccircle%20cx%3D%22520%22%20cy%3D%22500%22%20r%3D%222.5%22%2F%3E%3C%2Fg%3E%0A%3C%2Fsvg%3E" alt="Busola KidsCity" width={88} height={76} style={{objectFit:"contain",flexShrink:0}}/><div style={{minWidth:0}}><span className="eyebrow" style={{fontSize:10}}><LocalText>DESCOPERĂ LUMEA COPILULUI TĂU</LocalText></span><h2 id="busola-title" style={{fontSize:"clamp(22px,5vw,32px)",margin:"4px 0"}}><LocalText>Busola KidsCity</LocalText></h2></div></div><form onSubmit={e=>{e.preventDefault();if(query.trim())submitSearch(query.trim());else editSearch(true);}} onBlur={e=>{if(!e.relatedTarget || !e.currentTarget.contains(e.relatedTarget))setSuggestOpen(false);}}><label htmlFor="busola-query"><LocalText>Ce ai vrea să faceți?</LocalText></label><div style={{display:"flex",flexWrap:"wrap",gap:8,margin:"10px 0"}}><input required maxLength={180} id="busola-query" type="search" value={query} onFocus={()=>setSuggestOpen(true)} onBlur={e=>{if(!e.relatedTarget || !e.currentTarget.form?.contains(e.relatedTarget))setSuggestOpen(false);}} onKeyDown={e=>{if(e.key==="Escape")setSuggestOpen(false);}} onChange={e=>{setQuery(e.target.value);setSubmitted(null);setSuggestOpen(true);}} placeholder="Înot, 5 ani, Dumbrăvița…" style={{flex:"1 1 100%",minWidth:0,padding:12,borderRadius:12,border:"1px solid #c9b9ec",font:"inherit"}}/><button className="button" type="submit" style={{width:"100%",justifyContent:"center",border:0,minHeight:44}}><LocalText>Descoperă</LocalText></button>{suggestOpen&&matches.length>0&&<div id="busola-suggestions" aria-label="Sugestii de căutare" style={{width:"100%",background:"white",border:"1px solid #e1d9ef",borderRadius:12,display:"flex",flexDirection:"column",overflow:"hidden"}}>{matches.map(t=><button key={t} type="button" onClick={()=>{const next=query.trim().replace(/\S+$/,t);setQuery(next);submitSearch(next);}} style={{width:"100%",textAlign:"left",background:"white",color:"#253047",border:0,borderBottom:"1px solid #eee9f4",padding:"12px",font:"inherit",cursor:"pointer"}}>{t}</button>)}</div>}</div></form>{!hasResults&&!query.trim()&&<div style={{display:"flex",gap:6,flexWrap:"wrap"}}>{["Astăzi","Weekend","Gratuit","Excursii"].map(q=><button type="button" className="filter-reset" key={q} onClick={()=>{setQuery(q);submitSearch(q)}}>{q}</button>)}</div>}
<div id="busola-results" style={{marginTop:12,scrollMarginTop:120}}>
{hasResults&&<h3 style={{margin:"0 0 8px",fontSize:20,lineHeight:1.25,overflowWrap:"anywhere"}}>{heading}{ageText?(course?" pentru copii de ":" · ")+ageText:""}</h3>}
{hasResults&&<div style={{display:"flex",gap:14,flexWrap:"wrap",marginBottom:6}}>
<button className="kc-search-action" type="button" onClick={()=>editSearch(false)}>Modifică</button>
<button className="kc-search-action" type="button" onClick={()=>editSearch(true)}>Căutare nouă</button>
</div>}
<style>{`.kc-search-action{font:inherit;font-weight:700;font-size:14px;cursor:pointer;background:transparent;color:#493180;border:0;padding:6px 2px;min-height:40px;text-decoration:underline;text-underline-offset:3px}#busola-filters select,#busola-filters input{min-width:0;font-size:16px;border:1px solid #c9b9ec;border-radius:10px;background:white;color:#253047;margin-top:4px}#busola-filters label{min-width:0;font-size:14px}@media(max-width:800px){#busola-results{scroll-margin-top:78px!important}}`}</style>
<details key={submitted??"initial"} style={{background:"white",borderRadius:14,marginBottom:10}}>
<summary style={{padding:12,color:"#493799",cursor:"pointer",fontSize:14,fontWeight:700}}>{hasResults?[result.kind==="trip"?(result.distance?"Max. "+result.distance+" km":"Din Timișoara"):result.town||"Toate localitățile",result.setting,periodName(result.period),result.free?"Gratuit":result.budget?"Max. "+result.budget+" lei":"", "Filtre"].filter(Boolean).join(" · "):"Localitate și filtre"}</summary>
<form id="busola-filters" key={query} style={{display:"grid",gap:10,padding:12}} onSubmit={e=>{e.preventDefault();applyFilters(new FormData(e.currentTarget));e.currentTarget.closest("details")?.removeAttribute("open")}}>
{info.kind==="trip"?<label>Distanță maximă din Timișoara (km)<input name="distance" type="number" min="1" defaultValue={info.distance||""} style={{width:"100%",padding:10}}/></label>:<>
{info.kind==="play"&&<label>Tip de spațiu<select name="setting" defaultValue={info.setting||""} style={{width:"100%",padding:10}}><option value="">Toate</option><option value="interior">Interior</option><option value="exterior">Exterior</option></select></label>}
<label>Localitate<select name="town" defaultValue={info.town||""} style={{width:"100%",padding:10}}><option value="">Toate localitățile</option>{towns.map(t=><option key={t}>{t}</option>)}</select></label>
<label>Vârsta copilului<select name="age" defaultValue={info.age||""} style={{width:"100%",padding:10}}><option value="">Toate vârstele</option>{Array.from({length:19},(_,n)=><option key={n} value={n}>{n} {n===1?"an":"ani"}</option>)}</select></label>
<label>Preț maxim (lei) · 0 pentru gratuit<input name="price" type="number" min="0" placeholder="Orice buget" defaultValue={info.free?"0":info.budget||""} style={{width:"100%",padding:10}}/></label>
</>}
{(dated||info.kind==="events"||info.kind==="cinema")&&<label>Perioadă<select name="date" defaultValue={periodName(info.period)} style={{width:"100%",padding:10}}><option value="">Oricând</option><option>Astăzi</option><option>Mâine</option><option>Weekend</option></select></label>}
<button className="button" type="submit">Aplică filtrele</button></form>
<div style={{background:"white",borderRadius:14,padding:12,margin:"12px 0",display:info.kind==="trip"?"none":"flex",flexDirection:"column",alignItems:"stretch",gap:10}}><button type="button" className="filter-reset" disabled={locating} onClick={locate}><LocalText>{locating?"Se caută locația…":"📍 Folosește locația mea"}</LocalText></button>{gpsStatus&&<p role="status" style={{fontSize:13,margin:0}}>{gpsStatus}</p>}{(gps||locating)&&<button type="button" className="filter-reset" onClick={()=>{requestId.current++;setGps(null);setLocating(false);setGpsStatus("");}}><LocalText>Renunță la locație</LocalText></button>}<p style={{display:"block",width:"100%",fontSize:12,lineHeight:1.4,margin:0,color:"#69758a"}}><LocalText>Locația GPS nu este salvată.</LocalText></p></div></details>
{hasResults&&<div aria-live="polite">
{result.kind==="trip"&&<Link className="text-link" href="/weekend">Planifică după durata drumului și buget →</Link>}
<BusolaResults key={submitted??""} criteria={result} removeFilter={removeFilter} edit={()=>editSearch(false)}/><p><LocalText>Explorează și cataloagele complete:</LocalText></p><div style={{display:"flex",flexWrap:"wrap",gap:10}}>{result.links.map(l=><Link className="button" key={l.name} href={l.href}>{l.href.startsWith("/locuri-de-joaca")?"Locuri de joacă":l.name} →</Link>)}</div></div>}</div></div></section>;}
