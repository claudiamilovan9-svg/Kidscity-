import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { providerSlug } from "@/lib/provider-slug";

type Relation = { name: string } | { name: string }[] | null;
export type CatalogActivity = {
  slug: string;
  provider_name: string;
  activity_title: string;
  description: string | null;
  address: string | null;
  contact_phone: string | null;
  provider_website: string | null;
  source_url: string | null;
  min_age_months: number | null;
  max_age_months: number | null;
  price_label: string | null;
  schedule_text: string | null;
  duration_minutes: number | null;
  status_note: string | null;
  listing_status: string;
  location: Relation;
  category: Relation;
};
export type CatalogProvider = { slug: string; name: string; activities: CatalogActivity[]; indexable: boolean };

export function relationName(value: Relation): string | undefined { return (Array.isArray(value) ? value[0] : value)?.name; }
export function safeExternalUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try { const url = new URL(value); return url.protocol === "https:" || url.protocol === "http:" ? url.href : null; } catch { return null; }
}
function usefulSource(row: CatalogActivity): boolean {
  const url = safeExternalUrl(row.provider_website) || safeExternalUrl(row.source_url);
  if (!url) return false;
  const parsed = new URL(url);
  return !(/(^|\.)google\./i.test(parsed.hostname) && /\/(search|maps)(\/|$)/.test(parsed.pathname));
}
function isSubstantive(row: CatalogActivity): boolean {
  const description = row.description?.trim() ?? "";
  const boilerplate = /^(confirmă direct cu organizatorul|activitate sau locație prezentată în surse publice|ofertă potențială)/i.test(description);
  return usefulSource(row) && description.length >= 30 && (!!(row.address || row.contact_phone || row.provider_website) || (description.length >= 60 && !boilerplate));
}
const displayNames: Record<string, string> = { "animus-arena": "ANIMUS Arena", "liziera-park": "L’iziera Park", "css-bega": "CSȘ Bega", "kidgineers": "Kid’gineers", "tip-top-club": "Tip Top Club" };

// Anonymous public-only read; never use a service-role key or account cookies.
async function readCatalog(): Promise<CatalogProvider[]> {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || "https://nwjbqulxdzjsswrbkbsh.supabase.co", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r", { auth: { persistSession: false, autoRefreshToken: false } });
  const grouped = new Map<string, CatalogProvider>();
  const batchSize = 500;
  for (let offset = 0; ; offset += batchSize) {
    const { data, error } = await supabase.from("activity_catalog_entries").select("slug,provider_name,activity_title,description,address,contact_phone,provider_website,source_url,min_age_months,max_age_months,price_label,schedule_text,duration_minutes,status_note,listing_status,location:localities(name),category:categories(name)").eq("is_visible", true).neq("listing_status", "closed").order("slug", { ascending: true }).range(offset, offset + batchSize - 1);
    if (error) throw new Error("Public catalogue query failed: " + error.message);
    const rows = (data ?? []) as unknown as CatalogActivity[];
    for (const row of rows) {
      const slug = providerSlug(row.provider_name);
      if (!slug) continue;
      const current = grouped.get(slug) ?? { slug, name: displayNames[slug] ?? row.provider_name.trim(), activities: [], indexable: false };
      current.activities.push(row);
      current.indexable ||= isSubstantive(row);
      grouped.set(slug, current);
    }
    if (rows.length < batchSize) break;
  }
  return Array.from(grouped.values()).sort((a,b) => a.name.localeCompare(b.name, "ro"));
}
export const getCatalogProviders = unstable_cache(readCatalog, ["public-provider-catalog-v1"], { revalidate: 900 });
