import Link from "next/link";
import RecipeCatalog from "@/components/recipe-catalog";
import RecipeSafety from "@/components/recipe-safety";
import { recipes, getRecipe } from "@/lib/recipes";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo("/bucataria-kids/pachetel-scoala");

const schoolRecipes = recipes.filter(r => r.age === "6-12-ani" && r.meal === "Pachețel");
const week = [
  [
    "Luni",
    "pachetel-sandvis-mar-cascaval",
    "Castravete feliat și mandarină"
  ],
  [
    "Marți",
    "pachetel-lipie-linte-ardei",
    "Pară și iaurt simplu păstrat la rece"
  ],
  [
    "Miercuri",
    "pachetel-tortilla-cartofi-ardei",
    "Pâine și măr"
  ],
  [
    "Joi",
    "pachetel-cuscus-mazare-rosii",
    "Fruct de sezon și brânză păstrată la rece"
  ],
  [
    "Vineri",
    "pachetel-sandvis-curcan-avocado",
    "Morcov ras și banană"
  ]
] as const;

export default function Page() {
  return <main className="recipe-page">
    <nav className="recipe-breadcrumb"><Link href="/bucataria-kids">Bucătăria KidsCity</Link> / Pachețel pentru școală</nav>
    <header className="recipe-age-hero">
      <span aria-hidden="true">🎒</span>
      <h1>Ce punem azi în pachețel?</h1>
      <p>{schoolRecipes.length} idei de pachețel pentru școală, ușor de adaptat gusturilor copilului. Găsește rețete, ingrediente și timpul de preparare.</p>
      <a className="recipe-button" href="#retete">Vezi rețetele ↓</a>
    </header>
    <section aria-labelledby="school-week-title">
      <h2 id="school-week-title">Inspirație de luni până vineri</h2>
      <p>Un exemplu de combinații pe care le poți schimba. Adaugă apă și adaptează cantitățile după apetitul copilului.</p>
      <div className="recipe-grid">
        {week.map(([day, slug, sides]) => {
          const recipe = getRecipe(slug);
          if (!recipe) return null;
          return <article className="recipe-card" key={day}>
            <div className="recipe-card-top"><span className="recipe-icon" aria-hidden="true">🎒</span><span className="recipe-age">{day}</span></div>
            <h3><Link href={`/bucataria-kids/retete/${recipe.slug}`}>{recipe.title}</Link></h3>
            <p className="recipe-card-meta">⏱️ {recipe.minutes} min pentru rețetă</p>
            <p>Alături: {sides}.</p>
            <Link className="recipe-button" href={`/bucataria-kids/retete/${recipe.slug}`}>Vezi rețeta →</Link>
          </article>;
        })}
      </div>
    </section>
    <Link className="party-cta" href="/bucataria-kids/planificator"><span aria-hidden="true">🛒</span><div><strong>Planifică pachețelele și cumpărăturile</strong><small>Alege rețetele pentru fiecare zi din planificatorul existent.</small></div><b aria-hidden="true">→</b></Link>
    <section id="retete" aria-labelledby="school-recipes-title"><h2 id="school-recipes-title">Toate ideile de pachețel</h2>
      <RecipeCatalog recipes={schoolRecipes} initialAge="6-12-ani" fixedMeal="Pachețel"/>
    </section>
    <RecipeSafety packed/>
  </main>;
}
