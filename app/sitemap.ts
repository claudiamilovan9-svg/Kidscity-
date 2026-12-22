import type { MetadataRoute } from "next";
import { PUBLIC_SITEMAP_PATHS, SITE_ORIGIN } from "@/lib/seo";
import { homeActivities, homeActivityAges, homeActivityCategories } from "@/lib/home-activities";
import { recipes, recipeGroups } from "@/lib/recipes";
import { getCatalogProviders } from "@/lib/provider-catalog";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const providers = await getCatalogProviders().catch(error => { console.error("Provider sitemap:", error); return []; });
  const paths = ["/sr", ...PUBLIC_SITEMAP_PATHS, ...homeActivityCategories.map(c=>"/activitati-acasa/categorie/"+c.id), ...homeActivityAges.map(a=>"/activitati-acasa/varsta/"+a.id), ...homeActivities.map(a=>"/activitati-acasa/idei/"+a.slug), ...recipeGroups.map(g => "/bucataria-kids/varsta/" + g.id), ...recipes.map(r => "/bucataria-kids/retete/" + r.slug), ...providers.filter(provider => provider.indexable).map(provider => "/furnizori/" + provider.slug)];
  return paths.map(path => ({ url: new URL(path, SITE_ORIGIN).href }));
}
