import type { MetadataRoute } from "next";
import { PUBLIC_SITEMAP_PATHS, SITE_ORIGIN } from "@/lib/seo";
import { getCatalogProviders } from "@/lib/provider-catalog";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const providers = await getCatalogProviders().catch(error => { console.error("Provider sitemap:", error); return []; });
  const paths = [...PUBLIC_SITEMAP_PATHS, ...providers.filter(provider => provider.indexable).map(provider => "/furnizori/" + provider.slug)];
  return paths.map(path => ({ url: new URL(path, SITE_ORIGIN).href }));
}
