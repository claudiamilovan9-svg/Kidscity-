"use client";
import {useState,useEffect,useRef} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {cleanCatalogTerm} from "@/lib/catalog-search";
const Results=dynamic(()=>import("@/components/busola-results"),{ssr:false,loading:()=> <p role="status">Caut în catalog…</p>});
type Criteria={term:string;town?:string;age?:string;budget?:string;free:boolean;period:string;links:{name:string;href:string}[]};
type Reply={text:string;links?:{name:string;href:string}[];criteria?:Criteria};
type Message={question:string;reply:Reply};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const towns=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda","Chișoda","Giarmata","Săcălaz","Murani"];
const examples=["Robotică și IT pentru copii","Ce fac cu un copil de 7 ani?","Ce facem în weekend?","Activități gratuite astăzi","Stomatolog pentru copii","Teste COMPER"];
const links=(name:string,href:string)=>[{name,href}];
function answer(question:string,previous?:Criteria):Reply{
 const q=norm(question);
 if(/\b(112|urgenta|urgente|nu respira|inconstient|sufocare)\b/.test(q))return {text:"Dacă este o urgență medicală sau există pericol imediat, sună la 112. Kiki nu poate evalua simptome sau acorda asistență medicală.",links:links("Medici și sănătate","/sanatate")};
 if(/\b(febra|doza|tratament|diagnostic|medicament|durere|simptome|antibiotic|bolnav)\b/.test(q))return {text:"Nu pot stabili diagnostice sau indica tratamente. Pentru simptome ori întrebări medicale, discută cu un medic. Te pot ajuta să găsești datele cabinetelor.",links:links("Medici și sănătate","/sanatate")};
 if(/stomatolog|dentist|pedodont|ortodont|aparat dentar/.test(q))return {text:"În catalogul de stomatologie poți căuta cabinete pentru copii, filtra localitatea și consulta tarifele publicate. Confirmă disponibilitatea, costurile și CAS direct cu furnizorul.",links:links("Stomatologie pentru copii","/sanatate/stomatologie")};
 if(/pediatr|medic|psiholog|logoped|oftalmolog|ortoped|\borl\b|clinica|sanatate/.test(q))return {text:"Alege specialitatea în ghidul medical. Lista este informativă, nu un clasament de medici.",links:links("Medici și sănătate","/sanatate")};
 if(/comper|compere/.test(q))return {text:"Am pregătit o pagină cu arhive oficiale COMPER, subiecte și bareme pe ani și etape.",links:links("Teste COMPER","/scoala/comper")};
 if(/gazeta matemat/.test(q))return {text:"Găsești arhiva Gazeta Matematică Junior, calendarul concursului și seria B.",links:links("Gazeta Matematică","/scoala/gazeta-matematica")};
 if(/vacanta|calendar scolar|module scolare/.test(q))return {text:"Calendarul școlar include modulele și vacanțele pentru Timiș.",links:links("Calendar școlar","/scoala/calendar")};
 if(/manual|programa|fise|scoala|olimpiad|concurs/.test(q))return {text:"În KidsCity Școală găsești resurse educaționale și concursuri.",links:links("Școală","/scoala")};
 if(/aniversar|petrecere|zi de nastere/.test(q))return {text:"Găsești idei și furnizori pentru petreceri în catalogul dedicat.",links:links("Aniversări","/aniversari")};
 if(/^(buna|salut|hello|hei|mersi|multumesc)[!. ]*$/.test(q))return {text:"Cu drag! Spune-mi ce cauți: activități, evenimente, cinema, școală sau specialiști."};
 let term=q;const town=towns.find(t=>term.includes(norm(t)));if(town)term=term.replace(norm(town)," ");
 const age=term.match(/\b(\d{1,2})\s*ani?\b/);if(age)term=term.replace(age[0]," ");
 const budget=term.match(/(?:sub|maxim|pana la)\s*(\d+)\s*(?:lei|ron)/);if(budget)term=term.replace(budget[0]," ");
 const free=/gratuit|gratis|intrare libera/.test(term);
 const period=/weekend|sambata|duminica/.test(term)?"weekend":/maine/.test(term)?"tomorrow":/astazi|\bazi\b/.test(term)?"today":"";
 const cinema=/cinema|\bfilm(e)?\b/.test(term);const playground=/locuri? de joaca|parc de joaca/.test(term);
 term=term.replace(/\b(gratuit\w*|gratis|intrare libera|weekend|sambata|duminica|maine|astazi|azi|caut|vreau|as|dori|gasesc|gasim|recomanzi|recomandari|pentru|copilul|copil|copiii|copii|familie|de|in|la|cu|unde|mergem|pot|putem|merge|activitati|activitate|evenimente|eveniment|ce|fac|faci|facem|faceti|face|cursuri|curs|doar|si|am|o|un|fetita|fetita mea|baiat|baietel|fata|fiica|fiul|meu|mea|sunt|este|exista|ea|el|noi|imi|ne|astea|acestea|ceva)\b/g," ").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
 term=cleanCatalogTerm(term).replace(/\b(ani|an)\b/g," ").trim();
 if(playground)term="locuri de joaca";if(cinema)term="cinema";
 const follow=!term&&!!previous&&(!!town||!!age||!!budget||free||!!period)&&!(/\b(ce fac|ce facem|activitati|evenimente|idei)\b/.test(q));
 const c={term:follow?previous!.term:term,town:town||(follow?previous!.town:undefined),age:age&&Number(age[1])<=18?age[1]:follow?previous!.age:undefined,budget:budget?.[1]||(follow?previous!.budget:undefined),free:free||(follow?previous!.free:false),period:period||(follow?previous!.period:""),links:[] as {name:string;href:string}[]};
 const p=new URLSearchParams();if(c.term)p.set("q",c.term);if(c.town)p.set("locality",c.town);if(c.age)p.set("exactAge",c.age);if(c.budget)p.set("maxPrice",c.budget);if(c.free)p.set("free","1");if(c.period)p.set("period",c.period);const suffix=p.size?"?"+p.toString():"";
 c.links=[{name:"Cursuri și activități",href:(playground?"/locuri-de-joaca":"/activitati")+suffix},{name:"Evenimente",href:"/evenimente"+suffix},{name:"Cinema",href:"/cinema-pentru-copii"+suffix},{name:"Weekend în familie",href:"/weekend"+suffix}];
 if(c.period||!c.term)c.links.sort((a,b)=>Number(b.name==="Evenimente")-Number(a.name==="Evenimente"));if(c.period==="weekend")c.links.unshift({name:"Organizează-mi weekendul",href:"/weekend#plan"});return {text:"Iată ce poți explora în KidsCity"+(c.town?" în "+c.town:"")+(c.age?" pentru "+c.age+" ani":"")+(c.period==="today"?" astăzi":c.period==="tomorrow"?" mâine":c.period==="weekend"?" în weekend":"")+(c.free?", gratuit":"")+(c.budget?", până la "+c.budget+" lei":"")+". "+(c.term?"Căutare: "+c.term+". ":"")+"Alege o activitate pentru detalii sau rezervare.",criteria:c,links:c.links};
}
export default function Kiki(){const [open,setOpen]=useState(false);const [input,setInput]=useState("");const [messages,setMessages]=useState<Message[]>([]);const end=useRef<HTMLDivElement>(null);const field=useRef<HTMLInputElement>(null);const panel=useRef<HTMLDialogElement>(null);
 function ask(q:string){q=q.trim();if(!q)return;setMessages(old=>[...old.slice(-9),{question:q,reply:answer(q,old.at(-1)?.reply.criteria)}]);setInput("");}
 useEffect(()=>{const show=()=>setOpen(true);window.addEventListener("kidscity-open-kiki",show);return()=>window.removeEventListener("kidscity-open-kiki",show);},[]);useEffect(()=>{
   const box=panel.current;
   if(!open || !box)return;
   box.showModal();
   if(window.matchMedia("(min-width:801px)").matches) field.current?.focus({preventScroll:true});
   const viewport=window.visualViewport;
   const fit=()=>{
     if(!viewport)return;
     box.style.setProperty("--visible-height",viewport.height+"px");
     box.style.setProperty("--visible-top",viewport.offsetTop+"px");
   };
   fit();
   viewport?.addEventListener("resize",fit);
   viewport?.addEventListener("scroll",fit);
   return ()=>{
     viewport?.removeEventListener("resize",fit);
     viewport?.removeEventListener("scroll",fit);
     box.close();
   };
 },[open]);useEffect(()=>{if(open&&messages.length)end.current?.scrollIntoView({block:"nearest"});},[messages,open]);
 function close(){panel.current?.close();setOpen(false);}
 return <><style>{`
 .kc-kiki-launch{position:fixed;right:14px;bottom:20px;z-index:108;background:#6547c1;color:white;border:0;border-radius:30px;padding:12px 18px;box-shadow:0 5px 20px #35206b35;font-weight:800;cursor:pointer}
 .kc-kiki-panel{position:fixed;inset:auto 14px 76px auto;margin:0;padding:0;width:min(420px,calc(100vw - 28px));max-height:min(640px,75dvh);z-index:121;background:#fff;border:1px solid #e5dcef;border-radius:20px;box-shadow:0 12px 40px #25304733;flex-direction:column;overflow:hidden;color:#253047}
 .kc-kiki-panel[open]{display:flex}
 .kc-kiki-panel::backdrop{background:#21163460}
 html:has(.kc-kiki-panel[open]){overflow:hidden}
 .kc-kiki-panel header,.kc-kiki-panel form{flex-shrink:0}
 .kc-kiki-panel header button,.kc-kiki-panel form button{min-width:44px;min-height:44px}
 .kc-kiki-panel [role=log]{align-content:start;grid-template-columns:minmax(0,1fr)}
 .kc-kiki-panel [role=log]>*{min-width:0}
 
 @media(max-width:800px){
   .kc-kiki-launch{display:none}
   .kc-kiki-panel{inset:calc(var(--visible-top,0px) + 8px) 0 auto;margin:0 auto;width:min(460px,calc(100vw - 16px));max-width:100%;height:min(680px,calc(var(--visible-height,100dvh) - 16px));max-height:none;padding-bottom:env(safe-area-inset-bottom,0px);justify-content:flex-start}
   .kc-kiki-panel header{padding:5px 12px!important}
   .kc-kiki-panel [role=log]{grid-auto-rows:max-content}
   .kc-kiki-panel input{font-size:16px}
 }
 @media(max-height:400px){.kc-kiki-panel header strong+div{display:none}.kc-kiki-panel form{padding:4px!important}}
  .kc-kiki-panel button{cursor:pointer;font:inherit}.kc-kiki-panel a{overflow-wrap:anywhere}
 `}</style><button aria-haspopup="dialog" type="button" className="kc-kiki-launch" aria-expanded={open} aria-controls="kc-kiki-panel" onClick={()=>open?close():setOpen(true)}>✨ Kiki</button>{open&&<dialog ref={panel} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{
 if(e.target instanceof Element && e.target.closest("a")){close();return;}
 if(e.target!==e.currentTarget)return;
 const rect=e.currentTarget.getBoundingClientRect();
 if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)close();
 }} id="kc-kiki-panel" className="kc-kiki-panel" aria-label="Asistentul Kiki"><header style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:14,background:"#6547c1",color:"white"}}><div><strong>✨ Kiki</strong><div style={{fontSize:12}}>Asistentul KidsCity · beta</div></div><div style={{display:"flex",gap:8}}><button type="button" onClick={()=>setMessages([])} style={{border:0,background:"transparent",color:"white"}}>Nou</button><button type="button" aria-label="Închide Kiki" onClick={close} style={{border:0,background:"transparent",color:"white",fontSize:22}}>×</button></div></header><div role="log" aria-live="polite" style={{overflowY:"auto",overscrollBehavior:"contain",minHeight:0,padding:12,flex:"1 1 auto",display:"grid",gap:10}}><div style={{background:"#f1edff",borderRadius:12,padding:10}}>Bună! Sunt Kiki. Te ajut să cauți în KidsCity: activități, evenimente, școală și specialiști.</div>{!messages.length&&<Link onClick={close} href="/weekend#plan" style={{padding:12,borderRadius:14,background:"#53349b",color:"white",fontWeight:700}}>✨ Organizează-mi weekendul</Link>}{!messages.length&&examples.map(q=><button key={q} type="button" onClick={()=>ask(q)} style={{background:"white",border:"1px solid #ded6f4",borderRadius:12,padding:9,color:"#493799",textAlign:"left"}}>{q}</button>)}{messages.map((m,i)=><div key={i} style={{display:"grid",gap:8}}><div style={{justifySelf:"end",background:"#e0f3e9",borderRadius:12,padding:10,maxWidth:"90%",overflowWrap:"anywhere"}}>{m.question}</div><div style={{background:"#f1edff",borderRadius:12,padding:10,overflowWrap:"anywhere"}}>{m.reply.text}{m.reply.criteria&&i===messages.length-1&&<Results key={i} criteria={m.reply.criteria}/>} {!m.reply.criteria&&m.reply.links?.map(l=><Link key={l.href} href={l.href} onClick={close} style={{display:"block",padding:"7px 0",color:"#493799",fontWeight:700}}>{l.name} →</Link>)}</div></div>)}<div ref={end}/></div><form onSubmit={e=>{e.preventDefault();ask(input);}} style={{padding:10,borderTop:"1px solid #e5dcef",display:"flex",gap:6}}><input ref={field} aria-label="Întreabă Kiki" value={input} maxLength={300} onChange={e=>setInput(e.target.value)} placeholder="Întreabă Kiki…" style={{flex:1,minWidth:0,border:"1px solid #d6cbed",borderRadius:12,padding:10,fontSize:16}}/><button type="submit" disabled={!input.trim()} style={{background:"#6547c1",color:"white",border:0,borderRadius:12,padding:10}}>Trimite</button></form><small style={{padding:"0 10px 10px",fontSize:11,color:"#62596e"}}>Căutare automată în catalog, nu sfat medical. Nu introduce date personale sau medicale. Conversația nu este salvată.</small></dialog>}</>;
}
