import Image from "next/image";
import Link from "next/link";
import RecipeCatalog from "@/components/recipe-catalog";
import RecipeAgeLinks from "@/components/recipe-age-links";
import RecipeSafety from "@/components/recipe-safety";
import { recipes } from "@/lib/recipes";
import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/bucataria-kids");
export default function Page() {
  return <main className="recipe-page">
    <header className="recipe-hero">
      <div><span className="recipe-kicker">GĂTIM ÎMPREUNĂ · KIDSCITY</span><h1>Bucătăria KidsCity</h1><p>{recipes.length} de rețete și idei de mese pentru copii, de la diversificare până la pachețelul școlar.</p><a className="recipe-button" href="#retete">Descoperă rețetele ↓</a></div>
      <figure><Image src="/images/bucataria-kids.webp" alt="Prezentare ilustrativă cu idei de mic dejun, gustări și mese pentru familie" width={1000} height={667} sizes="(max-width: 700px) 100vw, 550px" priority/><figcaption>Imagine ilustrativă</figcaption></figure>
    </header>
<Link href="/atelier-de-craciun" style={{display:"flex",alignItems:"center",gap:12,background:"#e6f5ea",color:"#174b40",borderRadius:18,padding:16,marginTop:12,textDecoration:"none"}}><span aria-hidden="true" style={{fontSize:34}}>🎄</span><div style={{flex:1}}><strong style={{display:"block",fontSize:18}}>Atelier de Crăciun în familie</strong><small>Brăduți, Moși, oameni de zăpadă și masa festivă</small></div>→</Link>
    <Link className="party-cta" href="/bucataria-kids/pachetel-scoala"><span aria-hidden="true">🎒</span><div><strong>Pachețel pentru școală</strong><small>Idei rapide, rețete și inspirație pentru cinci zile de școală.</small></div><b aria-hidden="true">→</b></Link>
    <Link className="party-cta" href="/bucataria-kids/planificator"><span aria-hidden="true">🛒</span><div><strong>Meniul și lista mea de cumpărături</strong><small>Planifică mesele, pachețelul școlar și bifează ingredientele la cumpărături.</small></div><b aria-hidden="true">→</b></Link>
    <h2>Alege vârsta copilului</h2><RecipeAgeLinks/>
    <section id="retete"><h2>Toate rețetele</h2><RecipeCatalog recipes={recipes}/></section>
    <RecipeSafety infant/>
  </main>;
}
