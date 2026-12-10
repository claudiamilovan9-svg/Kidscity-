import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {SITE_ORIGIN} from "@/lib/seo";
import {getHomeActivity,getHomeCategory,getHomeAge,homeActivities} from "@/lib/home-activities";
import HomeActivityImage from "@/components/home-activity-image";
import HomeActivitySafety from "@/components/home-activity-safety";
export function generateStaticParams(){return homeActivities.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const a=getHomeActivity((await params).slug);if(!a)return {};const title=`${a.title} – activitate acasă pentru copii | KidsCity`;const description=`${a.title}: joc pentru copii de ${getHomeAge(a.age)?.label}, în aproximativ ${a.minutes} minute. Vezi materialele și instrucțiunile pas cu pas.`;const path=`/activitati-acasa/idei/${a.slug}`;return {title,description,alternates:{canonical:path},openGraph:{title,description,url:new URL(path,SITE_ORIGIN),type:"article"}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const a=getHomeActivity((await params).slug);if(!a)notFound();const c=getHomeCategory(a.category)!;const age=getHomeAge(a.age)!;const related=homeActivities.filter(r=>r.category===a.category&&r.slug!==a.slug).slice(0,4);return <main className="recipe-page recipe-detail home-activities-page">
 <nav className="recipe-breadcrumb"><Link href="/activitati-acasa">Activități acasă</Link> / <Link href={`/activitati-acasa/categorie/${c.id}`}>{c.label}</Link></nav>
 <header className="recipe-age-hero home-activity-hero"><span aria-hidden="true">{c.icon}</span><h1>{a.title}</h1><div className="recipe-pills"><span>{age.label} · orientativ</span><span>⏱️ {a.minutes} min</span><span>{a.cost===0?"0 lei cu ce ai acasă":`Până la ${a.cost} lei estimat`}</span></div></header>
 <figure className="home-activity-detail-cover"><HomeActivityImage category={a.category}/><figcaption>Imagine ilustrativă pentru categorie</figcaption></figure>
 <section className="recipe-detail-box"><h2>Materiale necesare</h2><ul>{a.materials.map(m=><li key={m}>{m}</li>)}</ul><p className="recipe-small">Cost suplimentar orientativ, dacă materialele obișnuite sunt deja acasă; prețurile pot varia.</p></section>
 <section className="recipe-detail-box"><h2>Pas cu pas</h2><ol>{a.steps.map((s,i)=><li key={i}>{s}</li>)}</ol><p><strong>Ce exersăm:</strong> {a.benefit}.</p>{a.safety&&<p><strong>Atenție:</strong> {a.safety}</p>}</section>
 <HomeActivitySafety/><h2>Mai multe idei din aceeași categorie</h2><div className="recipe-related">{related.map(r=><Link href={`/activitati-acasa/idei/${r.slug}`} key={r.slug}>{r.title} →</Link>)}</div><Link className="recipe-button" href={`/activitati-acasa/varsta/${age.id}`}>Toate activitățile pentru {age.label} →</Link>
 </main>;}
