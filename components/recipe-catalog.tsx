"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Clock, ArrowRight } from "lucide-react";
import { recipeGroups, mealTypes, declaredAllergens, type Recipe, type RecipeAge } from "@/lib/recipes";
const norm = (value:string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export default function RecipeCatalog({ recipes, initialAge, fixedMeal }: { recipes: Recipe[]; initialAge?: RecipeAge; fixedMeal?: (typeof mealTypes)[number] }) {
  const [query, setQuery] = useState("");
  const [age,setAge] = useState(initialAge || "");
  const [meal,setMeal] = useState<string>(fixedMeal || "");
  const [time,setTime] = useState("");
  const [exclude,setExclude] = useState<string[]>([]);
  const filtered = useMemo(() => recipes.filter(r => (!age || r.age===age) && (!meal || r.meal===meal) && (!time || r.minutes<=Number(time)) && !exclude.some(a=>r.allergens.includes(a)) && norm([r.title,...r.ingredients].join(" ")).includes(norm(query))),[recipes,query,age,meal,time,exclude]);
  const clear=()=>{setQuery("");setAge(initialAge||"");setMeal(fixedMeal||"");setTime("");setExclude([]);};
  return <section aria-label="Catalog rețete" className="recipe-catalog">
    <div className="recipe-filter">
      <label className="recipe-search"><Search size={20} aria-hidden="true"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Caută o rețetă sau un ingredient" aria-label="Caută rețete"/></label>
      <div className="recipe-selects">
        {!initialAge && <label>Vârstă<select value={age} onChange={e=>setAge(e.target.value as RecipeAge|"")}><option value="">Toate vârstele</option>{recipeGroups.map(g=><option key={g.id} value={g.id}>{g.label}</option>)}</select></label>}
        {!fixedMeal && <label>Tipul mesei<select value={meal} onChange={e=>setMeal(e.target.value)}><option value="">Toate mesele</option>{mealTypes.map(m=><option key={m}>{m}</option>)}</select></label>}
        <label>Timp de preparare<select value={time} onChange={e=>setTime(e.target.value)}><option value="">Orice durată</option>{[10,15,20,30,45].map(t=><option key={t} value={t}>Maxim {t} minute</option>)}</select></label>
      </div>
      <fieldset className="recipe-allergen-filter"><legend>Exclude alergeni declarați în ingrediente</legend>{declaredAllergens.map(a=><label key={a}><input type="checkbox" checked={exclude.includes(a)} onChange={()=>setExclude(v=>v.includes(a)?v.filter(x=>x!==a):[...v,a])}/>{a}</label>)}</fieldset>
      <p className="recipe-small">Filtrul nu garantează absența urmelor de alergeni; verifică etichetele.</p>
      <button type="button" className="filter-reset" onClick={clear}>{exclude.length?"Resetează inclusiv excluderile":"Resetează filtrele"}</button>
    </div>
    <p className="recipe-results" aria-live="polite">{filtered.length} {filtered.length===1?"rețetă":"rețete"}</p>
    {filtered.length===0 ? <div className="directory-state"><strong>Nu am găsit rețete cu aceste filtre.</strong>
{(query||time||(!fixedMeal&&meal))&&<button type="button" className="filter-reset" onClick={()=>{setQuery("");setTime("");setMeal(fixedMeal||"")}}>{fixedMeal?"Elimină textul și durata":"Elimină textul, durata și tipul mesei"}</button>}
{exclude.length>0&&<small>Ingredientele excluse rămân bifate când lărgești căutarea.</small>}</div> : <div className="recipe-grid">{filtered.map(r=><article className="recipe-card" key={r.slug}>
      <div className="recipe-card-top"><span className="recipe-icon" aria-hidden="true">{r.icon}</span><span className="recipe-age">{recipeGroups.find(g=>g.id===r.age)?.label}</span></div>
      <h3><Link href={`/bucataria-kids/retete/${r.slug}`}>{r.title}</Link></h3>
      <p className="recipe-card-meta"><Clock size={16}/> {r.minutes} min · {r.meal}</p>
      <p className="recipe-small">{r.allergens.length ? "Alergeni declarați: "+r.allergens.join(", ") : "Fără alergeni declarați în ingredientele enumerate"}</p>
      <Link href={`/bucataria-kids/retete/${r.slug}`} className="recipe-button">Vezi rețeta <ArrowRight size={17}/></Link>
    </article>)}</div>}
  </section>;
}
