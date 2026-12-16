import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, getRecipeGroup, recipes } from "@/lib/recipes";
import { SITE_ORIGIN } from "@/lib/seo";
import RecipeSafety from "@/components/recipe-safety";
export function generateStaticParams(){return recipes.map(r=>({slug:r.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const recipe=getRecipe((await params).slug);if(!recipe)return {};
 const group=getRecipeGroup(recipe.age)!;
 const title=`${recipe.title} – rețetă pentru copii | KidsCity`;
 const description=`${recipe.title}: ingrediente, mod de preparare în ${recipe.minutes} minute și informații despre alergeni. Idee de ${recipe.meal.toLowerCase()} pentru ${group.label}.`;
 const path=`/bucataria-kids/retete/${recipe.slug}`;
 return {title,description,alternates:{canonical:path},openGraph:{title,description,url:new URL(path,SITE_ORIGIN),type:"article"}};
}
export default async function Page({params}:{params:Promise<{slug:string}>}) {
 const recipe=getRecipe((await params).slug);if(!recipe)notFound();
 const group=getRecipeGroup(recipe.age)!;const infant=recipe.age==="6-12-luni";
 const related=recipes.filter(r=>r.age===recipe.age&&r.slug!==recipe.slug).slice(0,4);
 return <main className="recipe-page recipe-detail"><nav className="recipe-breadcrumb"><Link href="/bucataria-kids">Bucătăria KidsCity</Link> / <Link href={`/bucataria-kids/varsta/${group.id}`}>{group.label}</Link></nav>
 <header className="recipe-age-hero"><span aria-hidden="true">{recipe.icon}</span><h1>{recipe.title}</h1><div className="recipe-pills"><span>{group.label} · orientativ</span><span>⏱️ {recipe.minutes} min</span><span>{recipe.meal}</span></div></header>
 {infant && <p className="recipe-small">Pentru diversificare: adaptează textura, folosește ingrediente deja introduse și citește recomandările de siguranță de mai jos.</p>}
 <section className="recipe-detail-box"><h2>Ingrediente</h2><ul>{recipe.ingredients.map(i=><li key={i}>{i}</li>)}</ul><p className="recipe-small">Cantități pentru preparat, nu pentru o porție obligatorie.</p></section>
 <section className="recipe-detail-box"><h2>Mod de preparare</h2><ol>{recipe.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>{recipe.note&&<p><strong>Sfat:</strong> {recipe.note}</p>}</section>
 <section className="recipe-detail-box"><h2>Alergeni declarați</h2><p>{recipe.allergens.length?recipe.allergens.join(", "):"Nu sunt declarați alergeni în ingredientele enumerate."} Verifică etichetele și contaminarea încrucișată.</p></section>
 <RecipeSafety infant={infant} packed={recipe.meal==="Pachețel"}/>
 {recipe.meal==="Pachețel"&&<Link className="party-cta" href="/bucataria-kids/pachetel-scoala"><span aria-hidden="true">🎒</span><div><strong>Mai multe idei pentru pachețel</strong><small>Explorează toate ideile pentru școală.</small></div><b aria-hidden="true">→</b></Link>}
 <h2>Mai multe idei pentru {group.label}</h2><div className="recipe-related">{related.map(r=><Link key={r.slug} href={`/bucataria-kids/retete/${r.slug}`}>{r.icon} {r.title} →</Link>)}</div>
 <Link className="recipe-button" href={`/bucataria-kids/varsta/${group.id}`}>Toate rețetele pentru {group.label} →</Link>
 </main>;
}
