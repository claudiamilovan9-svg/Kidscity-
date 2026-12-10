import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {SITE_ORIGIN} from "@/lib/seo";
import {getHomeCategory,homeActivityCategories,homeActivities} from "@/lib/home-activities";
import HomeActivityLinks from "@/components/home-activity-links";
import HomeActivityCatalog from "@/components/home-activity-catalog";
import HomeActivitySafety from "@/components/home-activity-safety";
export function generateStaticParams(){return homeActivityCategories.map(c=>({category:c.id}));}
export async function generateMetadata({params}:{params:Promise<{category:string}>}):Promise<Metadata>{const c=getHomeCategory((await params).category);if(!c)return {};const title=`${c.label} – activități acasă pentru copii | KidsCity`;const path=`/activitati-acasa/categorie/${c.id}`;return {title,description:c.intro,alternates:{canonical:path},openGraph:{title,description:c.intro,url:new URL(path,SITE_ORIGIN),type:"website"}};}
export default async function Page({params}:{params:Promise<{category:string}>}){const c=getHomeCategory((await params).category);if(!c)notFound();return <main className="recipe-page home-activities-page"><nav className="recipe-breadcrumb"><Link href="/activitati-acasa">Activități acasă</Link> / {c.label}</nav><header className="recipe-age-hero home-activity-hero"><span aria-hidden="true">{c.icon}</span><h1>{c.label} – activități acasă</h1><p>{c.intro}</p></header><HomeActivityCatalog activities={homeActivities.filter(a=>a.category===c.id)} initialCategory={c.id}/><HomeActivityLinks activeCategory={c.id}/><HomeActivitySafety/></main>;}
