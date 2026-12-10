import Link from "next/link";
import { pageSeo } from "@/lib/seo";
import { getCatalogProviders, relationName } from "@/lib/provider-catalog";
import PartyPlanner from "@/components/party-planner";
export const metadata=pageSeo("/aniversari/planificator");
export default async function PartyPage(){
 const providers=await getCatalogProviders().catch(()=>[]);
 const options=providers.flatMap(p=>{
   const a=p.activities.find(a=>relationName(a.category)==="Petreceri și evenimente" || /petreceri de copii|petreceri pentru copii|petreceri private|pachete aniversare|aniversări pentru copii/i.test([a.activity_title,a.description].join(" ")));
   return a&&p.indexable?[{name:p.name,slug:p.slug,locality:relationName(a.location)??"Timiș și împrejurimi",description:a.activity_title,minAge:a.min_age_months,maxAge:a.max_age_months}]:[];
 }).sort((a,b)=>Number(b.slug==="animus-arena")-Number(a.slug==="animus-arena"));
 return <main className="listing-page party-page"><div className="party-wrap">
 <Link href="/aniversari" className="party-back">← Aniversări și petreceri</Link>
 <header className="party-hero"><span aria-hidden="true">🎂</span><div><h1>Petrecerea copilului meu</h1><p>Organizează o aniversare cu bucurie, fără griji: buget, invitați, locație, tematică și invitații digitale, în același loc.</p></div></header>
 <PartyPlanner providers={options}/>
 </div></main>;
}
