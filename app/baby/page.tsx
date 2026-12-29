import {pageSeo} from "@/lib/seo";
import {getCatalogProviders,relationName} from "@/lib/provider-catalog";
import BabyGuide from "@/components/baby-guide";
export const metadata=pageSeo("/baby");
export default async function BabyPage(){
 const providers=await getCatalogProviders().catch(()=>null);
 const items=(providers||[]).filter(p=>p.indexable).flatMap(p=>p.activities.flatMap(a=>{
  const min=a.min_age_months,max=a.max_age_months;
  if(min===null||min>47||min<0||max===null||max<min)return [];
  return [{slug:p.slug,name:p.name,title:a.activity_title,min,max,city:relationName(a.location)||"",price:a.price_label||""}];
 }));
 return <main className="listing-page"><BabyGuide items={items} failed={!providers}/></main>
}