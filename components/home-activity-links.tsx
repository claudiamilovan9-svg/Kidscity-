import Link from "next/link";
import {homeActivityCategories,homeActivityAges} from "@/lib/home-activities";
import HomeActivityImage from "@/components/home-activity-image";
export default function HomeActivityLinks({activeCategory,activeAge}:{activeCategory?:string;activeAge?:string}){
 return <>
 <h2>Explorează după categorie</h2><nav className="home-activity-categories" aria-label="Categorii de activități acasă">{homeActivityCategories.map(c=><Link className="home-activity-cat" key={c.id} href={`/activitati-acasa/categorie/${c.id}`} aria-current={activeCategory===c.id?"page":undefined}><HomeActivityImage category={c.id}/><strong>{c.icon} {c.label}</strong></Link>)}</nav>
 <h2>Alege vârsta copilului</h2><nav className="recipe-ages" aria-label="Activități pe vârste">{homeActivityAges.map(a=><Link className="recipe-age-card" key={a.id} href={`/activitati-acasa/varsta/${a.id}`} aria-current={activeAge===a.id?"page":undefined}><span aria-hidden="true">{a.icon}</span><strong>{a.label}</strong></Link>)}</nav>
 </>;
}
