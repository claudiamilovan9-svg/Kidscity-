import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipeGroup, recipeGroups, recipes, type RecipeAge } from "@/lib/recipes";
import { SITE_ORIGIN } from "@/lib/seo";
import RecipeCatalog from "@/components/recipe-catalog";
import RecipeAgeLinks from "@/components/recipe-age-links";
import RecipeSafety from "@/components/recipe-safety";
export function generateStaticParams() { return recipeGroups.map(g=>({age:g.id})); }
export async function generateMetadata({params}:{params:Promise<{age:string}>}):Promise<Metadata>{
  const g=getRecipeGroup((await params).age);if(!g)return {};
  const title=`Rețete pentru copii de ${g.label} | Bucătăria KidsCity`;
  const description=`Descoperă rețete și idei de mese pentru ${g.label}, cu ingrediente, pași de preparare, durată și alergeni declarați.`;
  const path=`/bucataria-kids/varsta/${g.id}`;
  return {title,description,alternates:{canonical:path},openGraph:{title,description,url:new URL(path,SITE_ORIGIN),type:"website"}};
}
export default async function Page({params}:{params:Promise<{age:string}>}) {
  const group=getRecipeGroup((await params).age);if(!group)notFound();
  return <main className="recipe-page"><nav className="recipe-breadcrumb"><Link href="/bucataria-kids">Bucătăria KidsCity</Link> / {group.label}</nav>
    <header className="recipe-age-hero"><span aria-hidden="true">{group.icon}</span><h1>Rețete pentru copii de {group.label}</h1><p>{group.intro}</p></header>
    <RecipeAgeLinks active={group.id}/>
    {group.id==="6-12-ani" && <Link className="party-cta" href="/bucataria-kids/pachetel-scoala"><span aria-hidden="true">🎒</span><div><strong>Pachețel pentru școală</strong><small>Idei rapide, rețete și inspirație pentru cinci zile de școală.</small></div><b aria-hidden="true">→</b></Link>}
    {group.id==="6-12-luni" && <RecipeSafety infant/>}
    <h2>{group.name}</h2><RecipeCatalog recipes={recipes.filter(r=>r.age===group.id)} initialAge={group.id as RecipeAge}/>
    {group.id!=="6-12-luni" && <RecipeSafety/>}<Link href="/bucataria-kids" className="filter-reset">Toate rețetele →</Link>
  </main>;
}
