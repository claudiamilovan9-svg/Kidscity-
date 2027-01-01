import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getCatalogProviders, relationName, safeExternalUrl, type CatalogProvider, type CatalogActivity } from "@/lib/provider-catalog";
import { SITE_ORIGIN } from "@/lib/seo";
import { getApprovedPlayVenue, getOfficialPlayGallery, venuePhotoSrc } from "@/lib/approved-play-venues";
import ApprovedVenueGallery from "@/components/approved-venue-gallery";

export const dynamic = "force-dynamic";
const getProvider = cache(async (slug: string) => (await getCatalogProviders()).find(item => item.slug === slug));
const metaDescription = (text: string) => text.length <= 155 ? text : text.slice(0, 152).replace(/\s+\S*$/, "") + "…";
const unique = (values: (string | null | undefined)[]) => Array.from(new Set(values.filter((v): v is string => !!v?.trim())));
// Photographs supplied by ANIMUS Arena for KidsCity publication in 2026.
const animusPhotos = [{ file: "animus-led-arena.webp", alt: "Arena de jocuri interactive cu podea LED ANIMUS Arena" }, { file: "animus-led-floor.webp", alt: "Podeaua LED interactivă ANIMUS Arena" }, { file: "animus-lounge-5.webp", alt: "Canapele și fotolii în zona de relaxare ANIMUS Arena" }, { file: "animus-lounge-4.webp", alt: "Masă și perne în zona de socializare ANIMUS Arena" }];
function isAnimus(provider: CatalogProvider) { return provider.slug === "animus-arena"; }
// Photos from the official D’ Point Studio gallery, authorized by the studio on 14 December 2026.
const dpointPhotos = [
  { file: "dpoint-sala.webp", alt: "Sala de antrenament D’ Point Studio", height: 683 },
  { file: "dpoint-echipamente.webp", alt: "Echipamente sportive la D’ Point Studio", height: 683 },
  { file: "dpoint-receptie.webp", alt: "Recepția D’ Point Studio", height: 695 },
  { file: "dpoint-vestiare.webp", alt: "Vestiarele D’ Point Studio", height: 683 },
];
function isDpoint(provider: CatalogProvider) { return provider.slug === "d-point-studio"; }
function seo(provider: CatalogProvider) {
  const localities = unique(provider.activities.map(a => relationName(a.location)));
  const first = provider.activities[0];
  const title = isAnimus(provider) ? "ANIMUS Arena – Loc de joacă și petreceri pentru copii | KidsCity" : `${provider.name} – ${localities.join(", ") || "Activități pentru copii"} | KidsCity`;
  const description = isAnimus(provider) ? "Descoperă ANIMUS Arena din Timișoara: jocuri interactive pe podea LED, fotografii aprobate, rezervări și informații utile pentru familii." : metaDescription(`${provider.name}${localities.length ? " în " + localities.join(", ") : ""}: ${first.activity_title}. ${first.description || "Vezi activitățile și datele de contact în catalogul KidsCity."}`);
  return { title, description };
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const provider = await getProvider((await params).slug);
  if (!provider) return { title: "Furnizorul nu a fost găsit | KidsCity", robots: { index: false, follow: true } };
  const { title, description } = seo(provider);
  const path = `/furnizori/${provider.slug}`;
  const cover = getApprovedPlayVenue(provider.slug)?.photos[0];
  return { title, description, alternates: { canonical: path }, robots: { index: provider.indexable, follow: true }, openGraph: { type: "website", locale: "ro_RO", siteName: "KidsCity", url: new URL(path, SITE_ORIGIN), title, description, ...(cover ? { images: [{ url: venuePhotoSrc(cover), alt: cover.alt }] } : isDpoint(provider) ? { images: [{ url: "/images/providers/dpoint-sala.webp", alt: dpointPhotos[0].alt }] } : {}) }, twitter: { card: cover || isDpoint(provider) ? "summary_large_image" : "summary", title, description, ...(cover ? { images: [venuePhotoSrc(cover)] } : isDpoint(provider) ? { images: ["/images/providers/dpoint-sala.webp"] } : {}) } };
}
function ActivityDetails({ entry, animus }: { entry: CatalogActivity; animus: boolean }) {
  const locality = relationName(entry.location);
  const category = relationName(entry.category);
  const website = safeExternalUrl(entry.provider_website);
  const source = safeExternalUrl(entry.source_url);
  const phone = entry.contact_phone?.replace(/[^+0-9]/g, "");
  const ageKnown = entry.min_age_months !== null && entry.max_age_months !== null && !(entry.min_age_months === 0 && entry.max_age_months === 216);
  return <article id={"activity-"+entry.slug} className="activity-card" style={{padding:18,scrollMarginTop:180}}>
    <h3 style={{marginTop:0}}>{entry.activity_title}</h3>
    {entry.description && <p>{entry.description}</p>}
    <dl style={{display:"grid",gap:6,margin:"14px 0"}}>
      {category && <div><dt><strong>Categorie</strong></dt><dd style={{margin:0}}>{category}</dd></div>}
      {locality && <div><dt><strong>Localitate</strong></dt><dd style={{margin:0}}>{locality}</dd></div>}
      {entry.address && <div><dt><strong>Adresă publicată</strong></dt><dd style={{margin:0}}>{entry.address}</dd></div>}
      <div><dt><strong>Vârstă</strong></dt><dd style={{margin:0}}>{animus ? "De la 7 ani, conform site-ului oficial" : ageKnown ? `${Math.floor(entry.min_age_months! / 12)}–${Math.floor(entry.max_age_months! / 12)} ani` : "De confirmat la organizator"}</dd></div>
      {entry.price_label && <div><dt><strong>Tarif indicat în catalog</strong></dt><dd style={{margin:0}}>{entry.price_label}</dd></div>}
      {(entry.schedule_text || animus) && <div><dt><strong>Program / rezervare</strong></dt><dd style={{margin:0}}>{animus ? "Acces cu rezervare confirmată în prealabil" : entry.schedule_text}</dd></div>}
      {(entry.duration_minutes || animus) && <div><dt><strong>Durată</strong></dt><dd style={{margin:0}}>{animus ? "40 de minute pentru sesiunea standard; verifică pachetele" : entry.duration_minutes + " minute"}</dd></div>}
    </dl>
    {entry.status_note && <p className="activity-catalog-note">{entry.status_note}</p>}
    <div className="activity-card-links" style={{display:"flex",gap:12,flexWrap:"wrap"}}>
      {phone && <a href={`tel:${phone}`}>Sună: {entry.contact_phone}</a>}
      {website && <a href={website} target="_blank" rel="noopener noreferrer">Site organizator ↗</a>}
      {source && source !== website && <a href={source} target="_blank" rel="noopener noreferrer">Sursa informațiilor ↗</a>}
    </div>
  </article>;
}
export default async function ProviderPage({ params }: { params: Promise<{ slug: string }> }) {
  const provider = await getProvider((await params).slug);
  if (!provider) notFound();
  const animus = isAnimus(provider);
  const approvedVenue = getApprovedPlayVenue(provider.slug);
  const officialGallery = getOfficialPlayGallery(provider.slug);
  const localities = unique(provider.activities.map(a => relationName(a.location)));
  const categories = unique(provider.activities.map(a => relationName(a.category)));
  const breadcrumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Acasă", item: new URL("/", SITE_ORIGIN).href }, { "@type": "ListItem", position: 2, name: "Furnizori", item: new URL("/furnizori", SITE_ORIGIN).href }, { "@type": "ListItem", position: 3, name: provider.name, item: new URL(`/furnizori/${provider.slug}`, SITE_ORIGIN).href }] };
  return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"20px 16px 40px"}}>
    {provider.indexable && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbs).replace(/</g,"\\u003c")}}/>}
    <nav aria-label="Navigare în catalog" style={{display:"flex",gap:12,flexWrap:"wrap",paddingBottom:12}}><Link href="/">Acasă</Link><span aria-hidden="true">›</span><Link href="/furnizori">Furnizori</Link></nav>
    <header className="listing-intro" style={{padding:"24px 0"}}><span className="eyebrow">CATALOG KIDSCITY · FURNIZOR LOCAL</span><h1>{provider.name}</h1>{localities.length > 0 && <p><strong>{localities.join(" · ")}</strong></p>}<p>{animus ? "Arenă indoor de jocuri interactive pe podea LED, pentru familii, copii de la 7 ani și grupuri. Sunt disponibile și pachete pentru evenimente private; verifică oferta direct la arenă." : categories.length ? categories.join(" · ") : "Activități din catalogul KidsCity."}</p>{approvedVenue && <p style={{fontWeight:700,color:"#276749"}}>✓ Acord de publicare primit de la organizator{approvedVenue.date ? ` la ${approvedVenue.date}` : ""}</p>}<p style={{fontSize:14}}>Confirmă direct la organizator programul, tarifele, accesul și disponibilitatea.</p></header>
    {/* Permission received on 18 Dec 2026 for Shopping City only. */}
    {provider.slug === "energy-kids-shopping-city" && (
      <section aria-label="Fotografii Energy Kids Shopping City" style={{padding:"0 0 24px"}}>
        <h2>Traseul de aventură</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:12}}>
          {[
            {src:"https://energykids.ro/wp-content/uploads/2026/02/IMG_2236-scaled.jpg", alt:"Pasarelă portocalie cu plase laterale multicolore"},
            {src:"https://energykids.ro/wp-content/uploads/2026/02/IMG_2241-scaled.jpg", alt:"Traseu cu obstacole moi și cilindri suspendați"}
          ].map(({src,alt}) => (
            <a key={src} href={src} target="_blank" rel="noopener noreferrer">
              <Image unoptimized src={src} alt={alt} width={1000} height={750} referrerPolicy="no-referrer" style={{width:"100%",height:"auto",borderRadius:16}}/>
            </a>
          ))}
        </div>
        <a className="text-link" href="https://energykids.ro/locatii/timisoara-shopping-city/" target="_blank" rel="noopener noreferrer">Galeria oficială Energy Kids Shopping City ↗</a>
      </section>
    )}
    {animus && <section aria-label="Fotografii aprobate ANIMUS Arena" style={{padding:"0 0 24px"}}><h2>Fotografii reale ale locației</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:12}}>{animusPhotos.map(photo=><figure key={photo.file} style={{margin:0}}><a href={`/images/playgrounds/${photo.file}`} target="_blank" rel="noopener noreferrer"><Image src={`/images/playgrounds/${photo.file}`} alt={photo.alt} width={photo.file === "animus-led-arena.webp" ? 884 : photo.file === "animus-led-floor.webp" ? 1200 : 1080} height={photo.file === "animus-led-arena.webp" ? 1200 : photo.file === "animus-led-floor.webp" ? 800 : 811} sizes="(max-width: 700px) 100vw, 50vw" style={{width:"100%",height:"auto",borderRadius:16}}/></a><figcaption style={{fontSize:13}}>{photo.alt}</figcaption></figure>)}</div><p><a className="text-link" href="https://animusarena.ro/" target="_blank" rel="noopener noreferrer">Site oficial ANIMUS Arena și rezervări ↗</a>{" · "}<a className="text-link" href="https://animusarena.ro/preturi" target="_blank" rel="noopener noreferrer">Tarife și pachete ↗</a></p></section>}
    {!animus && approvedVenue && <section aria-label={`Fotografii aprobate ${provider.name}`} style={{padding:"0 0 24px"}}><h2>Fotografii reale ale locației</h2><ApprovedVenueGallery venue={approvedVenue}/>{officialGallery ? <p><a className="text-link" href={officialGallery.gallery} target="_blank" rel="noopener noreferrer">Galeria oficială Magic Town ↗</a></p> : <><p>Imaginile sunt detalii din fotografiile trimise de organizator, decupate pentru a nu publica persoane.</p><a className="text-link" href="https://rollerdreams.ro/" target="_blank" rel="noopener noreferrer">Site oficial Roller Dreams ↗</a></>}</section>}
    {officialGallery && !approvedVenue && <section aria-label={`Fotografii pe site-ul oficial ${provider.name}`} style={{padding:"0 0 24px"}}><h2>Fotografii ale locației – site oficial</h2><p>Descoperă decorurile și zonele tematice în fotografiile publicate de organizator.</p><div style={{display:"flex",flexWrap:"wrap",gap:"8px 18px",alignItems:"center"}}>{officialGallery.photos.map(photo=><a key={photo.url} className="text-link" href={photo.url} target="_blank" rel="noopener noreferrer">{photo.label} ↗</a>)}</div><p><a className="activity-profile-button" href={officialGallery.gallery} target="_blank" rel="noopener noreferrer">Vezi galeria oficială ↗</a></p></section>}
    {isDpoint(provider) && <section aria-label="Fotografii D’ Point Studio" style={{padding:"0 0 24px"}}>
      <h2>Fotografii reale ale studioului</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:12}}>
        {dpointPhotos.map(photo=><figure key={photo.file} style={{margin:0}}>
          <a href={`/images/providers/${photo.file}`} target="_blank" rel="noopener noreferrer">
            <Image src={`/images/providers/${photo.file}`} alt={photo.alt} width={1024} height={photo.height} sizes="(max-width: 700px) 100vw, 50vw" style={{width:"100%",height:"auto",borderRadius:16}}/>
          </a>
          <figcaption style={{fontSize:13}}>{photo.alt}</figcaption>
        </figure>)}
      </div>
      <p>Sursa fotografiilor: D’ Point Studio – <a className="text-link" href="https://dpointstudio.ro/exploreaza-studio-ul/" target="_blank" rel="noopener noreferrer">Galeria oficială ↗</a></p>
      <div style={{display:"flex",flexWrap:"wrap",gap:"8px 18px",alignItems:"center"}}><a className="text-link" href="https://dpointstudio.ro/clase-de-grup/clase-copii/" target="_blank" rel="noopener noreferrer">Program și înscrieri pentru copii ↗</a><a className="text-link" href="https://dpointstudio.ro/investitia-ta/" target="_blank" rel="noopener noreferrer">Tarife publicate de studio ↗</a></div>
    </section>}
    <section><h2>Activități și informații utile pentru părinți</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,300px),1fr))",gap:16}}>{provider.activities.map(entry=><ActivityDetails key={entry.slug} entry={entry} animus={animus}/>)}</div></section>
    <section style={{marginTop:24}}><h2>Descoperă și alte activități</h2><div style={{display:"flex",flexWrap:"wrap",gap:10}}><Link className="filter-reset" href="/locuri-de-joaca">Locuri de joacă</Link><Link className="filter-reset" href="/activitati">Toate activitățile</Link><Link className="filter-reset" href="/aniversari">Aniversări</Link><Link className="filter-reset" href="/furnizori">Toți furnizorii</Link></div></section>
  </main>;
}
