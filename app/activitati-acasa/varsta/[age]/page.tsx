import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {SITE_ORIGIN} from "@/lib/seo";
import {getHomeAge,homeActivityAges,homeActivities} from "@/lib/home-activities";
import HomeActivityLinks from "@/components/home-activity-links";
import HomeActivityCatalog from "@/components/home-activity-catalog";
import HomeActivitySafety from "@/components/home-activity-safety";
export function generateStaticParams(){return homeActivityAges.map(a=>({age:a.id}));}
export async function generateMetadata({params}:{params:Promise<{age:string}>}):Promise<Metadata>{const a=getHomeAge((await params).age);if(!a)return {};const title=`Activități acasă pentru copii de ${a.label} | KidsCity`;const path=`/activitati-acasa/varsta/${a.id}`;return {title,description:a.intro,alternates:{canonical:path},openGraph:{title,description:a.intro,url:new URL(path,SITE_ORIGIN),type:"website"}};}
export default async function Page({params}:{params:Promise<{age:string}>}){const a=getHomeAge((await params).age);if(!a)notFound();return <main className="recipe-page home-activities-page"><nav className="recipe-breadcrumb"><Link href="/activitati-acasa">Activități acasă</Link> / {a.label}</nav><header className="recipe-age-hero home-activity-hero"><span aria-hidden="true">{a.icon}</span><h1>Activități acasă pentru copii de {a.label}</h1><p>{a.intro}</p></header><HomeActivityCatalog activities={homeActivities.filter(x=>x.age===a.id)} initialAge={a.id}/><HomeActivityLinks activeAge={a.id}/><HomeActivitySafety/></main>;}
