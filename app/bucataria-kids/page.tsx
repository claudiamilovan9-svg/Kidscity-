import Image from "next/image";
import RecipeCatalog from "@/components/recipe-catalog";
import RecipeAgeLinks from "@/components/recipe-age-links";
import RecipeSafety from "@/components/recipe-safety";
import { recipes } from "@/lib/recipes";
import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/bucataria-kids");
export default function Page() {
  return <main className="recipe-page">
    <header className="recipe-hero">
      <div><span className="recipe-kicker">GĂTIM ÎMPREUNĂ · KIDSCITY</span><h1>Bucătăria KidsCity</h1><p>40 de rețete și idei de mese pentru copii, de la diversificare până la pachețelul școlar.</p><a className="recipe-button" href="#retete">Descoperă rețetele ↓</a></div>
      <figure><Image src="/images/bucataria-kids.webp" alt="Prezentare ilustrativă cu idei de mic dejun, gustări și mese pentru familie" width={1000} height={667} sizes="(max-width: 700px) 100vw, 550px" priority/><figcaption>Imagine ilustrativă</figcaption></figure>
    </header>
    <h2>Alege vârsta copilului</h2><RecipeAgeLinks/>
    <section id="retete"><h2>Toate rețetele</h2><RecipeCatalog recipes={recipes}/></section>
    <RecipeSafety infant/>
  </main>;
}
