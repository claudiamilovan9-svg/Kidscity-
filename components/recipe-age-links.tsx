import Link from "next/link";
import { recipeGroups } from "@/lib/recipes";
export default function RecipeAgeLinks({ active }: { active?: string }) {
  return <nav className="recipe-ages" aria-label="Rețete pe categorii de vârstă">{recipeGroups.map(g=><Link className="recipe-age-card" key={g.id} href={`/bucataria-kids/varsta/${g.id}`} aria-current={active===g.id?"page":undefined}><span aria-hidden="true">{g.icon}</span><strong>{g.label}</strong><small>{g.name}</small></Link>)}</nav>;
}
