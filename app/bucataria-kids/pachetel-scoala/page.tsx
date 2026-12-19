import SchoolWeek from "@/components/school-week";
import Link from "next/link";
import RecipeCatalog from "@/components/recipe-catalog";
import RecipeSafety from "@/components/recipe-safety";
import { recipes } from "@/lib/recipes";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo("/bucataria-kids/pachetel-scoala");

const schoolRecipes = recipes.filter(r => r.age === "6-12-ani" && r.meal === "Pachețel");


export default function Page() {
  return <main className="recipe-page">
    <nav className="recipe-breadcrumb"><Link href="/bucataria-kids">Bucătăria KidsCity</Link> / Pachețel pentru școală</nav>
    <header className="recipe-age-hero">
      <span aria-hidden="true">🎒</span>
      <h1>Ce punem azi în pachețel?</h1>
      <p>{schoolRecipes.length} idei de pachețel pentru școală, ușor de adaptat gusturilor copilului. Găsește rețete, ingrediente și timpul de preparare.</p>
      <a className="recipe-button" href="#retete">Toate rețetele ↓</a>
    </header>
    <SchoolWeek />
    <Link className="party-cta" href="/bucataria-kids/planificator"><span aria-hidden="true">🛒</span><div><strong>Deschide planificatorul general</strong><small>Vezi pachețelele adăugate și planifică celelalte mese.</small></div><b aria-hidden="true">→</b></Link>
    <section id="retete" aria-labelledby="school-recipes-title"><h2 id="school-recipes-title">Toate ideile de pachețel</h2>
      <RecipeCatalog recipes={schoolRecipes} initialAge="6-12-ani" fixedMeal="Pachețel"/>
    </section>
    <RecipeSafety packed/>
  </main>;
}
