"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {Search,Clock,ArrowRight} from "lucide-react";
import {homeActivityCategories,homeActivityAges,homeActivityMaterials,getHomeAge,getHomeCategory,type HomeActivity,type HomeActivityAge,type HomeActivityCategory} from "@/lib/home-activities";
import HomeActivityImage from "@/components/home-activity-image";
const norm = (value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
export default function HomeActivityCatalog({activities,initialAge,initialCategory}:{activities:HomeActivity[];initialAge?:HomeActivityAge;initialCategory?:HomeActivityCategory}){
 const [query,Q]=useState(""),[age,A]=useState(initialAge||""),[category,C]=useState(initialCategory||""),[time,T]=useState(""),[material,M]=useState(""),[cost,B]=useState("");
 const items=useMemo(()=>activities.filter(a=>(!age||age===a.age)&&(!category||category===a.category)&&(!time||a.minutes<=Number(time))&&(!material||a.tags.includes(material))&&(!cost||a.cost<=Number(cost))&&norm([a.title,a.benefit,...a.materials].join(" ")).includes(norm(query))),[activities,age,category,time,material,cost,query]);
 const clear=()=>{Q("");A(initialAge||"");C(initialCategory||"");T("");M("");B("");};
 return <section aria-label="Catalog activități acasă">
 <div className="recipe-filter"><label className="recipe-search"><Search size={20} aria-hidden="true"/><input value={query} onChange={e=>Q(e.target.value)} placeholder="Caută o activitate sau un material" aria-label="Caută activități"/></label>
 <div className="recipe-selects">
 {!initialAge&&<label>Vârstă<select aria-label="Vârstă" value={age} onChange={e=>A(e.target.value as HomeActivityAge|"")}><option value="">Toate vârstele</option>{homeActivityAges.map(a=><option key={a.id} value={a.id}>{a.label}</option>)}</select></label>}
 {!initialCategory&&<label>Categorie<select aria-label="Categorie" value={category} onChange={e=>C(e.target.value as HomeActivityCategory|"")}><option value="">Toate categoriile</option>{homeActivityCategories.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}</select></label>}
 <label>Durată<select aria-label="Durată" value={time} onChange={e=>T(e.target.value)}><option value="">Orice durată</option>{[10,15,20,30,45].map(t=><option key={t} value={t}>Maxim {t} minute</option>)}</select></label>
 <label>Materiale<select aria-label="Materiale" value={material} onChange={e=>M(e.target.value)}><option value="">Orice materiale</option>{homeActivityMaterials.map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Cost suplimentar estimat<select aria-label="Cost suplimentar estimat" value={cost} onChange={e=>B(e.target.value)}><option value="">Orice buget</option><option value="0">0 lei, cu ce ai acasă</option><option value="5">Maxim 5 lei estimat</option><option value="10">Maxim 10 lei estimat</option></select></label>
 </div><p className="recipe-small">Costurile sunt estimări orientative, presupunând că ai deja materialele obișnuite; dacă trebuie să le cumperi, prețurile pot varia.</p><button className="filter-reset" type="button" onClick={clear}>Resetează filtrele</button></div>
 <p className="recipe-results" aria-live="polite">{items.length} {items.length===1?"activitate":"activități"}</p><p className="recipe-small">Imagini ilustrative pentru fiecare categorie.</p>
 {items.length===0?<div className="directory-state"><strong>Nu am găsit activități cu aceste filtre.</strong><button className="filter-reset" type="button" onClick={()=>{Q("");T("");M("");B("");C(initialCategory||"")}}>{age?"Păstrează vârsta și caută din nou":"Elimină filtrele suplimentare"}</button></div>:<div className="recipe-grid">{items.map(a=><article className="recipe-card home-activity-card" key={a.slug}><HomeActivityImage category={a.category}/><div className="recipe-card-top"><span className="home-activity-category-label">{getHomeCategory(a.category)?.icon} {getHomeCategory(a.category)?.label}</span><span className="recipe-age">{getHomeAge(a.age)?.label}</span></div><h3><Link href={`/activitati-acasa/idei/${a.slug}`}>{a.title}</Link></h3><p className="recipe-card-meta"><Clock size={16}/> {a.minutes} min · {a.cost===0?"0 lei cu ce ai acasă":`până la ${a.cost} lei estimat`}</p><p className="recipe-small">{a.benefit}</p><Link className="recipe-button" href={`/activitati-acasa/idei/${a.slug}`}>Vezi activitatea <ArrowRight size={17}/></Link></article>)}</div>}
 </section>;
}
