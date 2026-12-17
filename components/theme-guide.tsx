import Link from "next/link";
import { VenuePhotoImage } from "@/components/approved-venue-gallery";
import { getApprovedPlayVenue, getOfficialPlayGallery } from "@/lib/approved-play-venues";
import { getCatalogProviders, relationName } from "@/lib/provider-catalog";
import { themeGuides, themedProviders, type ThemeKey } from "@/lib/theme-guides";

export function ThemeLinks({ parent, exclude }: { parent?: string; exclude?: ThemeKey }) {
  const guides = themeGuides.filter(g => (!parent || g.parent === parent) && g.key !== exclude);
  return <section className="theme-links" aria-label="Ghiduri tematice KidsCity">
    <h2>Explorează după temă</h2>
    <div className="theme-links-grid">{guides.map(g => <Link key={g.key} href={g.path} className="theme-link"><span aria-hidden="true">{g.icon}</span><strong>{g.label}</strong><span aria-hidden="true">→</span></Link>)}</div>
  </section>;
}

export default async function ThemeGuide({ theme }: { theme: ThemeKey }) {
  const guide = themeGuides.find(g => g.key === theme)!;
  // Uses the same anonymous, visible, non-closed catalog as the provider pages.
  const providers = themedProviders(await getCatalogProviders(), theme);
  const playground = theme === "interior" || theme === "exterior";
  const groupTotal = providers.reduce((sum, p) => sum + p.activities.length, 0);
  return <main className="theme-guide">
    <nav aria-label="Navigare în ghid"><Link href="/">Acasă</Link> / <Link href={guide.parent}>{guide.parentLabel}</Link></nav>
    <header className="theme-hero"><span className="eyebrow">GHID KIDSCITY · TIMIȘOARA ȘI ÎMPREJURIMI</span><h1>{guide.title}</h1><p>{guide.intro}</p><a className="activity-profile-button" href="#selectie">Descoperă {providers.length} {playground ? "locații" : "furnizori"} ↓</a></header>
    <section className="theme-tips"><h2>{playground ? "Ce să verifici înainte de vizită" : "Cum alegi un curs potrivit"}</h2><ul>{guide.tips.map(tip => <li key={tip}>{tip}</li>)}</ul></section>
    <section id="selectie"><h2>{playground ? "Locații din catalog" : "Furnizori și activități din catalog"}</h2><p>{providers.length} {playground ? "locații" : "furnizori"} · {groupTotal} înregistrări. Informațiile provin din catalogul KidsCity; confirmă programul, tarifele, facilitățile și disponibilitatea direct la organizator.</p>
    {providers.length === 0 ? <p>Momentan nu sunt rezultate în această categorie. <Link className="text-link" href={guide.parent}>Consultă catalogul complet.</Link></p> : <div className="theme-provider-grid">
      {providers.map(provider => { const approvedVenue = getApprovedPlayVenue(provider.slug); const cover = approvedVenue?.photos[0]; const officialGallery = getOfficialPlayGallery(provider.slug); return <article className="theme-provider" key={provider.slug}>
        {cover && <Link href={`/furnizori/${provider.slug}`}><VenuePhotoImage photo={cover} width={cover.width} height={cover.height} sizes="(max-width: 700px) 100vw, 360px" className="theme-provider-photo"/></Link>}
        <h3><Link href={`/furnizori/${provider.slug}`}>{provider.name}</Link></h3>
        {approvedVenue && <p style={{fontWeight:700,fontSize:13,color:"#276749"}}>✓ Acord de publicare primit de la organizator</p>}
        {provider.slug==="roller-dreams-dumbravita" && playground && <p className="theme-locality">Recreere indoor · patinaj pe role</p>}
        <p className="theme-locality">📍 {Array.from(new Set(provider.activities.map(a => relationName(a.location)).filter((v): v is string => !!v))).join(" · ") || "Localitate de confirmat"}</p>
        <ul className="theme-provider-activities">{provider.activities.slice(0, 3).map(activity => <li key={activity.slug}><strong>{activity.activity_title}</strong>{activity.description && <p>{activity.description}</p>}{activity.price_label && <small>Tarif în catalog: {activity.price_label}</small>}</li>)}</ul>
        {provider.activities.length > 3 && <p className="theme-locality">Și alte {provider.activities.length - 3} activități în această categorie.</p>}
        <Link className="activity-profile-button" href={`/furnizori/${provider.slug}`}>{approvedVenue || officialGallery ? "Vezi detalii și fotografii" : "Vezi profilul"} →</Link>
        {officialGallery && <a className="text-link" href={officialGallery.gallery} target="_blank" rel="noopener noreferrer">Fotografii pe site-ul oficial ↗</a>}
      </article>; })}
    </div>}
    </section>
    <p><Link className="filter-reset" href={guide.parent}>{guide.parentLabel} →</Link></p>
    <ThemeLinks exclude={theme}/>
  </main>;
}
