"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { recipes } from "@/lib/recipes";
import { weekdays, normalizeIngredient, restoreKitchenPlan, clearStaleChecks, STORAGE_KEY } from "@/lib/kitchen-plan";

const key = "kidscity-school-week-v1";
const options = recipes.filter(r => r.age === "6-12-ani" && r.meal === "Pachețel");
const defaults = ["pachetel-sandvis-mar-cascaval","pachetel-lipie-linte-ardei","pachetel-tortilla-cartofi-ardei","pachetel-cuscus-mazare-rosii","pachetel-sandvis-curcan-avocado"];
const sides = [
  ["Castravete feliat", "mandarină"],
  ["Pară", "iaurt simplu păstrat la rece"],
  ["Pâine", "măr"],
  ["Fruct de sezon", "brânză păstrată la rece"],
  ["Morcov ras", "banană"]
];
function itemsFor(slugs: string[]) {
  const items = new Map<string, {label: string; days: string[]}>();
  slugs.forEach((slug, i) => {
    const recipe = options.find(r => r.slug === slug);
    for (const label of [...(recipe?.ingredients ?? []), ...sides[i]]) {
      const id = normalizeIngredient(label);
      const item = items.get(id) ?? {label, days: [] as string[]};
      item.days.push(weekdays[i]);
      items.set(id, item);
    }
  });
  return Array.from(items, ([id, item]) => ({...item, id: JSON.stringify([id, item.days])}));
}

export default function SchoolWeek() {
  const [menu, setMenu] = useState(defaults);
  const [checked, setChecked] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "null");
      const saved = defaults.map((slug,i) => options.find(r => r.slug === data?.menu?.[i])?.slug ?? slug);
      setMenu(saved);
      setChecked(itemsFor(saved).map(item => item.id).filter(id => Array.isArray(data?.checked) && data.checked.includes(id)));
    } catch { setError(true); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready && !error) {
      try { localStorage.setItem(key, JSON.stringify({menu, checked})); }
      catch { setError(true); }
    }
  }, [menu, checked, ready, error]);

  const items = itemsFor(menu);
  function update(next: string[]) {
    setMenu(next);
    setChecked(itemsFor(next).map(item => item.id).filter(id => checked.includes(id)));
    setNotice("");
  }
  function transfer() {
    try {
      const old = restoreKitchenPlan(JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"));
      const next = {...old, days: old.days.map(row => [...row])};
      let added = 0;
      menu.forEach((slug,i) => {
        if (!next.days[i][3]) { next.days[i][3] = slug; added++; }
      });
      if (added) localStorage.setItem(STORAGE_KEY, JSON.stringify(clearStaleChecks(old, next)));
      setNotice(added ? "Zile completate în planificator: " + added + ". Garniturile rămân pe această listă." : "Toate cele cinci zile au deja pachețel.");
    } catch { setNotice("Planificatorul nu a putut fi actualizat."); }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(items.filter(i => !checked.includes(i.id)).map(i => "☐ " + i.label + " (" + i.days.join(", ") + ")").join("\n"));
      setNotice("Am copiat ce mai ai de cumpărat.");
    } catch { setNotice("Browserul nu a permis copierea listei."); }
  }
  return <section id="saptamana" style={{scrollMarginTop: "16rem"}} aria-labelledby="school-week-title">
    <h2 id="school-week-title">Pachețelul săptămânii</h2>
    <p>Schimbă rețeta oricărei zile. Lista include și gustările de alături. Adaugă apă și adaptează cantitățile după apetitul copilului.</p>
    <p>{error ? "Modificările nu se pot salva pe acest dispozitiv." : "Meniul și bifele se păstrează în acest browser."}</p>
    <a className="recipe-button" onClick={() => document.getElementById("cumparaturi")?.setAttribute("open","")} href="#cumparaturi">🛒 Lista de cumpărături ↓</a>
    <div style={{display:"grid", gap:12, marginBlock:16}}>
      {menu.map((slug,i) => {
        const r = options.find(o => o.slug === slug);
        if (!r) return null;
        return <article key={i} style={{background:"#f7f5ff",borderRadius:18,padding:16,minWidth:0}}>
          <strong style={{color:"#5435a0"}}>{weekdays[i]} · {r.minutes} min</strong>
          <select disabled={!ready} aria-label={"Pachețel pentru " + weekdays[i]} value={slug}
            style={{display:"block",width:"100%",fontSize:16,padding:10,border:"1px solid #d5cdec",borderRadius:12,background:"white",color:"#22283c",marginBlock:8}}
            onChange={e => update(menu.map((s,j) => i === j ? e.target.value : s))}>
            {options.map(o => <option key={o.slug} value={o.slug}>{o.title}</option>)}
          </select>
          <Link style={{fontWeight:700,color:"#5435a0"}} href={"/bucataria-kids/retete/"+slug}>{r.title} →</Link>
          <div>Alături: {sides[i].join(" și ")}.</div>
          {r.allergens.length > 0 && <small>Alergeni: {r.allergens.join(", ")}</small>}
        </article>;
      })}
    </div>
    <button className="recipe-button" disabled={!ready} onClick={transfer}>Adaugă rețetele în zilele libere</button>
    <p role="status">{notice}</p>
    <details id="cumparaturi" open style={{scrollMarginTop:"16rem",background:"#f0faf6",padding:16,borderRadius:18}}>
      <summary style={{cursor:"pointer",fontWeight:800,color:"#195744"}}>Lista de cumpărături · {checked.length}/{items.length} bifate</summary>
      <p>Ingrediente identice apar pe un singur rând. Cantitatea indicată este pentru fiecare utilizare.</p>
      <button className="recipe-button" disabled={!ready || checked.length === items.length} onClick={copy}>Copiază ce lipsește</button>
      <button disabled={!checked.length} style={{padding:12}} onClick={() => {setChecked([]); setNotice("");}}>Șterge bifele</button>
      {items.map(({id,label,days}) => <label key={id} style={{display:"flex",gap:12,alignItems:"center",paddingBlock:10,borderBottom:"1px solid #d8e9df"}}>
        <input type="checkbox" disabled={!ready} style={{width:21,height:21,flexShrink:0,accentColor:"#5538ac"}} checked={checked.includes(id)}
          onChange={e => {setChecked(e.target.checked ? [...checked,id] : checked.filter(v => v !== id)); setNotice("");}}/>
        <span><span style={{textDecoration:checked.includes(id) ? "line-through":"none"}}>{label}</span><small style={{display:"block"}}>{days.join(", ")}</small></span>
      </label>)}
    </details>
  </section>;
}
