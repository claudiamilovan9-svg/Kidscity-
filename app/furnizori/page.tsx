import { pageSeo } from "@/lib/seo";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProviderDirectory from "@/components/provider-directory";
import { getCatalogProviders } from "@/lib/provider-catalog";

export const metadata = pageSeo("/furnizori");

export const dynamic = "force-dynamic";
export default async function ProvidersPage() {
  const catalog = await getCatalogProviders().catch(error => { console.error("Public provider directory:", error); return []; });
  return (
    <main className="listing-page">
      <header className="site-header">
        <Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link>
        <Link className="login-link" href="/autentificare">Intră în cont</Link>
      </header>
      <div className="listing-intro">
        <Link className="back-home" href="/"><ArrowLeft size={14}/> Pagina principală</Link>
        <span className="eyebrow">FURNIZORI DIN COMUNITATE</span>
        <h1>Descoperă <span>furnizori locali</span></h1>
        <p>Explorează furnizori identificați în surse publice. Prezența în catalog nu înseamnă parteneriat sau listare confirmată de furnizor.</p>
      </div>
      <ProviderDirectory />
      {catalog.length > 0 && <section style={{maxWidth:1120,margin:"24px auto",padding:"16px"}}><h2>Profilurile furnizorilor din catalog</h2><p>{catalog.length} furnizori cu activități publice. Deschide profilul pentru informații și surse.</p><details><summary style={{cursor:"pointer",fontWeight:700}}>Vezi lista completă a furnizorilor →</summary><ul style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:8,paddingLeft:20}}>{catalog.map(provider=><li key={provider.slug}><Link className="text-link" href={`/furnizori/${provider.slug}`}>{provider.name}</Link></li>)}</ul></details></section>}
    </main>
  );
}
