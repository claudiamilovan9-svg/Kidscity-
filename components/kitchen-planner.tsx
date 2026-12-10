"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {recipes,recipeGroups, type RecipeAge} from "@/lib/recipes";
import {weekdays,mealSlots,initialKitchenPlan,restoreKitchenPlan,getShoppingList,clearStaleChecks,normalizeIngredient,STORAGE_KEY,type KitchenPlan} from "@/lib/kitchen-plan";
export default function KitchenPlanner(){
 const [plan,setPlan]=useState(initialKitchenPlan);
 const [ready,setReady]=useState(false);
 const [storageError,setStorageError]=useState(false);
 const [day,setDay]=useState(0);
 const [age,setAge]=useState<RecipeAge>("6-12-ani");
 const [item,setItem]=useState("");
 const [notice,setNotice]=useState("");
 useEffect(()=>{try{const raw=localStorage.getItem(STORAGE_KEY);if(raw)setPlan(restoreKitchenPlan(JSON.parse(raw)));}catch{setStorageError(true);}setReady(true);},[]);
 useEffect(()=>{if(!ready||storageError)return;try{localStorage.setItem(STORAGE_KEY,JSON.stringify(plan));}catch{setStorageError(true);}},[plan,ready,storageError]);
 const change=(fn:(p:KitchenPlan)=>KitchenPlan)=>{setPlan(p=>clearStaleChecks(p,fn(p)));setNotice("");};
 const list=getShoppingList(plan);
 const checked=list.filter(i=>plan.checked.includes(i.key)).length;
 const count=plan.days.flat().filter(Boolean).length;
 function addManual(){const label=item.trim();if(!label||plan.manual.length>=100)return;if(list.some(i=>i.key===normalizeIngredient(label))){setNotice("Ingredientul este deja în listă.");return;}change(p=>({...p,manual:[...p.manual,label]}));setItem("");}
 async function copyList(){try{await navigator.clipboard.writeText(list.map(i=>(plan.checked.includes(i.key)?"✓ ":"☐ ")+i.label+(i.uses>1?" (×"+i.uses+" utilizări)":"")).join("\n"));setNotice("Lista a fost copiată.");}catch{setNotice("Copierea nu este disponibilă în acest browser.");}}
 if(!ready)return <p role="status">Se încarcă planificatorul…</p>;
 return <>
 <div className="party-account"><div><strong>🗓️ Meniul meu săptămânal</strong><p>Alege rețetele pentru fiecare zi și construiește lista de ingrediente. Planul se salvează pe acest dispozitiv, în browser.</p>{storageError&&<p role="alert">Browserul nu permite salvarea locală. Nu închide pagina până nu copiezi lista.</p>}</div><a className="party-primary" href="#cumparaturi">🛒 Lista de cumpărături</a></div>
 <section className="party-panel" id="meniu"><h2>🍽️ Planifică mesele</h2><p>Alege rețete potrivite copilului, preferințelor și nevoilor familiei. Nu este necesar să completezi toate mesele; adaptează cantitățile și verifică alergenii.</p>
 <div className="party-nav" aria-label="Ziua săptămânii">{weekdays.map((d,i)=><button type="button" className="party-chip" key={d} aria-pressed={i===day} onClick={()=>setDay(i)}>{d}{plan.days[i].some(Boolean)?" ✓":""}</button>)}</div>
 <label>Rețete din categoria de vârstă<select value={age} onChange={e=>setAge(e.target.value as RecipeAge)}>{recipeGroups.filter(g=>g.id!=="6-12-luni").map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select></label>
 <h3>{weekdays[day]}</h3><div className="party-grid">{mealSlots.map((slot,i)=>{const selected=plan.days[day][i];const options=recipes.filter(r=>r.age===age&&(i===3?["Pachețel","Gustare"].includes(r.meal):r.meal===slot));const current=recipes.find(r=>r.slug===selected);return <div className="kitchen-slot" key={slot}><label>{slot}<select value={selected} onChange={e=>change(p=>({...p,days:p.days.map((row,j)=>j===day?row.map((v,k)=>k===i?e.target.value:v):row)}))}><option value="">Alege o rețetă</option>{current&&!options.some(r=>r.slug===selected)&&<option value={selected}>{current.title} (alesă anterior)</option>}{options.map(r=><option key={r.slug} value={r.slug}>{r.title}</option>)}</select></label>{current&&<><Link className="party-secondary" target="_blank" rel="noopener noreferrer" href={"/bucataria-kids/retete/"+current.slug}>Vezi rețeta · {current.minutes} min →</Link><small>{current.allergens.length?"Alergeni declarați: "+current.allergens.join(", "):"Verifică ingredientele și etichetele."}</small></>}</div>})}</div>
 <p><strong>{count}</strong> mese planificate în întreaga săptămână</p><p className="recipe-small">Meniul este un organizator de rețete alese de tine, nu un plan nutrițional personalizat. Pentru diversificare și alergii, consultă recomandările individuale.</p>
 </section>
 <section className="party-panel" id="cumparaturi"><h2>🛒 Lista de cumpărături</h2><p>Ingredientele din mesele alese apar automat. Dacă un ingredient exact se repetă, numărul de utilizări este afișat; verifică totalul cantităților pentru familia ta.</p>
 <label>Adaugă ingrediente dintr-o altă rețetă<select value="" onChange={e=>{const slug=e.target.value;if(slug&&!plan.extras.includes(slug))change(p=>({...p,extras:[...p.extras,slug]}));}}><option value="">Alege o rețetă suplimentară</option>{recipes.filter(r=>!plan.extras.includes(r.slug)).map(r=><option key={r.slug} value={r.slug}>{r.title} · {recipeGroups.find(g=>g.id===r.age)?.label}</option>)}</select></label>
 {plan.extras.map(slug=><div key={slug} className="party-list-row"><span>{recipes.find(r=>r.slug===slug)?.title}</span><button className="party-remove" type="button" aria-label="Elimină rețeta suplimentară" onClick={()=>change(p=>({...p,extras:p.extras.filter(x=>x!==slug)}))}>×</button></div>)}
 <div className="party-entry" style={{marginTop:12}}><input aria-label="Ingredient sau produs" placeholder="Ex. lapte, pâine, șervețele" maxLength={100} value={item} onChange={e=>setItem(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")addManual();}}/><button className="party-primary" type="button" onClick={addManual} disabled={!item.trim()||plan.manual.length>=100}>Adaugă</button></div>
 <p role="status">{checked} din {list.length} articole bifate</p>{list.length>0&&<progress value={checked} max={list.length} aria-label="Progres cumpărături"/>}
 {list.map(i=><div className="party-list-row" key={i.key}><label className={"party-check"+(plan.checked.includes(i.key)?" party-done":"")}><input type="checkbox" checked={plan.checked.includes(i.key)} onChange={e=>setPlan(p=>({...p,checked:e.target.checked?[...p.checked,i.key]:p.checked.filter(k=>k!==i.key)}))}/>{i.label}{i.uses>1?" · ×"+i.uses+" utilizări":""}</label>{i.manual&&<button type="button" className="party-remove" aria-label={"Elimină "+i.label} onClick={()=>change(p=>({...p,manual:p.manual.filter(v=>normalizeIngredient(v)!==i.key)}))}>×</button>}</div>)}
 {list.length===0&&<p>Alege o masă sau adaugă un produs pentru a începe.</p>}
 <div className="party-actions"><button className="party-primary" type="button" onClick={copyList} disabled={!list.length}>Copiază lista</button><button className="party-secondary" type="button" disabled={!checked} onClick={()=>setPlan(p=>({...p,checked:[]}))}>Debifează toate</button><button className="party-delete" type="button" onClick={()=>{if(window.confirm("Ștergi meniul și lista de cumpărături de pe acest dispozitiv?")){setPlan(initialKitchenPlan());setNotice("Planul a fost resetat.");}}}>Resetează planul</button></div>{notice&&<p role="status">{notice}</p>}
 </section>
 </>;
}
