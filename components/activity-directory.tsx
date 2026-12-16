"use client";
import LocalText from "@/components/local-text";
import { providerSlug } from "@/lib/provider-slug";
import {catalogMatches,catalogAgeFit,catalogBudgetFit} from "@/lib/catalog-search";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@supabase/supabase-js";
import { createClient as accountClient } from "@/lib/supabase/client";
import { MapPin, Search, SlidersHorizontal, ArrowRight, LoaderCircle, Sparkles } from "lucide-react";

type Activity = {
  id: string;
  title: string;
  slug: string;
  description: string;
  min_age_months: number;
  max_age_months: number;
  price_min_amount: number | null;
  price_max_amount: number | null;
  price_label: string;
  price_unit: string;
  provider_name: string;
  provider_website: string | null;
  contact_phone: string | null;
  source_url: string;
  schedule_text: string | null;
  duration_minutes: number | null;
  listing_status: "needs_confirmation" | "seasonal" | "closed";
  status_note: string;
  category: { name: string; slug: string } | null;
  location: { name: string } | null;
};

function normalizeSearch(value: string | null | undefined): string {
  return (value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("ro").trim().replace(/\s+/g, " ");
}

function isParkOrPlayground(activity: Activity): boolean {
  const name = normalizeSearch([activity.title, activity.provider_name, activity.category?.name].join(" "));
  return /\b(?:parc(?:ul|uri|urile)?|loc(?:ul|uri|urile)? (?:de )?joaca|spati(?:u|ul|i|ile) (?:de )?joaca|playgrounds?)\b/.test(name);
}


const playgroundIllustrations = {
  indoor: { file: "indoor.webp", alt: "Ilustrație generică a unui spațiu de joacă interior" },
  outdoor: { file: "outdoor.webp", alt: "Ilustrație generică a unui loc de joacă în aer liber" },
  party: { file: "party.webp", alt: "Ilustrație generică a unui spațiu pentru petreceri de copii" },
  adventure: { file: "adventure.webp", alt: "Ilustrație generică a unui spațiu de joacă și aventură" },
} as const;

const playgroundPhotos: Record<string, { file: string; alt: string; label: string; author: string; year: number; source: string; license: string; licenseUrl: string }> = {
  "parc-ion-creanga": {
    file: "parc-ion-creanga.webp",
    alt: "Tobogane în Parcul Copiilor Ion Creangă din Timișoara",
    label: "Fotografie a locului de joacă",
    author: "Mister No",
    year: 2013,
    source: "https://commons.wikimedia.org/wiki/File:Parcul_Copiilor_-_panoramio_(4).jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  "parc-dacia-tm": {
    file: "parc-dacia-tm.webp",
    alt: "Alei, fântână și biserică în Parcul Dacia din Timișoara",
    label: "Fotografie a parcului (nu a dotărilor de joacă)",
    author: "Irimia florin",
    year: 2025,
    source: "https://commons.wikimedia.org/wiki/File:Dacia_Park_in_Timi%C8%99oara.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

function AnimusPhotos() {
  // Photographs supplied by ANIMUS Arena for KidsCity publication in 2026.
  const photos = [
    { file: "animus-led-arena.webp", alt: "Arena de jocuri interactive cu podea LED ANIMUS Arena" },
    { file: "animus-led-floor.webp", alt: "Podeaua LED interactivă ANIMUS Arena" },
    { file: "animus-lounge-5.webp", alt: "Canapele și fotolii în zona de relaxare ANIMUS Arena" },
    { file: "animus-lounge-4.webp", alt: "Masă și perne în zona de socializare ANIMUS Arena" },
  ];
  return <figure style={{ margin: 0, background: "#f7f3ff" }}>
    <div style={{ display: "grid", gap: 6 }}>
      {photos.map((photo) => <a key={photo.file} href={`/images/playgrounds/${photo.file}`} target="_blank" rel="noopener noreferrer" aria-label={photo.alt}>
        <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden" }}>
          <Image src={`/images/playgrounds/${photo.file}`} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectFit: "contain" }} />
        </div>
      </a>)}
    </div>
    <figcaption style={{ padding: "6px 12px", fontSize: 12, lineHeight: 1.4, color: "#59466d", textAlign: "left" }}>
      <strong>Fotografii ANIMUS Arena</strong>
    </figcaption>
  </figure>;
}

function PlaygroundPhoto({ photo }: { photo: typeof playgroundPhotos[string] }) {
  return <figure style={{ margin: 0, background: "#f7f3ff" }}>
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden" }}>
      <Image src={`/images/playgrounds/${photo.file}`} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectFit: "contain" }} />
    </div>
    <figcaption style={{ padding: "6px 12px", fontSize: 12, lineHeight: 1.4, color: "#59466d", textAlign: "left" }}>
      <strong>{photo.label} · {photo.year}</strong><br/>
      <a href={photo.source} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>{photo.author} / Wikimedia Commons</a>
      {" · "}<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>{photo.license}</a>
      {" · redimensionată, format WebP"}
    </figcaption>
  </figure>;
}

function PlaygroundIllustration({ activity }: { activity: Activity }) {
  const photo = playgroundPhotos[activity.slug];
  if (photo) return <PlaygroundPhoto photo={photo}/>;
  const title = normalizeSearch(activity.title);
  const details = normalizeSearch([activity.title, activity.description, activity.provider_name].join(" "));
  const outdoor = /\b(exterior|aer liber|outdoor|parc(?:ul|uri|urile)?|gradina)\b/;
  const adventure = /aventur|escalad|trambulin/;
  const party = /petrec(?:eri|ere)|aniversar|rezervare privata/;
  const indoor = /\b(interior|indoor)\b/;
  const kind = outdoor.test(title) ? "outdoor" :
    adventure.test(title) ? "adventure" :
    indoor.test(title) ? "indoor" :
    party.test(title) ? "party" :
    outdoor.test(details) ? "outdoor" :
    adventure.test(details) ? "adventure" :
    indoor.test(details) ? "indoor" :
    party.test(details) ? "party" : "indoor";
  const illustration = playgroundIllustrations[kind];
  return <figure style={{ margin: 0, background: "#f7f3ff" }}>
    <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden" }}>
      <Image src={`/images/playgrounds/${illustration.file}`} alt={illustration.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectFit: "cover" }} />
    </div>
    <figcaption style={{ padding: "6px 12px", fontSize: 12, lineHeight: 1.4, color: "#59466d", textAlign: "left" }}>Imagine ilustrativă · nu reprezintă locația reală</figcaption>
  </figure>;
}

const providerMedia: Record<string, {logo?: string; photos: string[]}> = {
  "dpoint-gimnastica": {photos:["dpoint-sala","dpoint-echipamente"]},
  "muzica-canto-academia-de-muzica": {logo:"academy-logo",photos:["academy-canto"]},
  "muzica-chitara-academia-de-muzica": {logo:"academy-logo",photos:["academy-chitara"]},
  "muzica-pian-academia-de-muzica": {logo:"academy-logo",photos:["academy-pian"]},
  "muzica-tobe-academia-de-muzica": {logo:"academy-logo",photos:["academy-tobe"]},
  "mga-arhitectura": {logo:"moga-logo",photos:["moga-atelier1","moga-atelier2"]},
  "mga-grafica-pictura-handcraft-timisoara": {logo:"moga-logo",photos:["moga-atelier1"]},
  "balet-denisse-timisoara": {logo:"denisse-logo",photos:[]},
  "ballet-denisse-timisoara": {logo:"denisse-logo",photos:[]},
};
function ProviderMedia({activity}:{activity:Activity}) {
  const media=providerMedia[activity.slug];
  if (!media) return null;
  return <div style={{display:"grid",gap:8,padding:12,background:"#fff"}}>
    {media.logo && <Image src={`/images/providers/${media.logo}.webp`} alt={`Logo ${activity.provider_name}`} width={280} height={100} style={{width:"100%",height:80,objectFit:"contain"}} />}
    {media.photos.length>0 && <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(100px,1fr))",gap:8}}>
      {media.photos.map((photo,index)=><a key={photo} href={`/images/providers/${photo}.webp`} target="_blank" rel="noopener noreferrer"><Image src={`/images/providers/${photo}.webp`} alt={`${activity.provider_name} – imagine ${index+1}`} width={320} height={200} style={{width:"100%",height:140,objectFit:"cover",borderRadius:12}} /></a>)}
    </div>}
    {activity.slug === "dpoint-gimnastica" && <small style={{textAlign:"center",fontSize:12,color:"#59466d"}}>Fotografii D’ Point Studio · site oficial</small>}
  </div>;
}

const fallbackLocalities = ["Timișoara", "Dumbrăvița", "Giroc", "Moșnița Nouă", "Ghiroda"];
const fallbackCategories = [
  { slug: "sport-miscare", name: "Sport și mișcare" },
  { slug: "arta-creativitate", name: "Artă și creativitate" },
  { slug: "educatie-stem", name: "Educație și STEM" },
  { slug: "muzica", name: "Muzică" },
  { slug: "limbi-straine", name: "Limbi străine" },
  { slug: "natura-aventura", name: "Natură și aventură" },
  { slug: "petreceri-evenimente", name: "Petreceri și evenimente" },
  { slug: "after-school-ingrijire", name: "After-school și îngrijire" },
];

const ageOptions = [
  { label: "0–3 ani", min: 0, max: 47 },
  { label: "4–6 ani", min: 48, max: 83 },
  { label: "7–10 ani", min: 84, max: 131 },
  { label: "11–14 ani", min: 132, max: 179 },
  { label: "15–18 ani", min: 180, max: 227 },
];

export default function ActivityDirectory({ compact = false, freeOnly = false, partyOnly = false, favoritesOnly = false, playgroundOnly = false }: { compact?: boolean; freeOnly?: boolean; partyOnly?: boolean; favoritesOnly?: boolean; playgroundOnly?: boolean }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [favoritesError, setFavoritesError] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [guestFavorites, setGuestFavorites] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const db = useMemo(() => accountClient(), []);
  const readGuest = (): string[] => {
    const raw: unknown = JSON.parse(localStorage.getItem("kidscity-favorites-v1") ?? "[]");
    return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === "string") : [];
  };
  useEffect(() => {
    let active = true;
    let generation = 0;
    let currentUser: string | null = null;
    let initialized = false;
    let timer: ReturnType<typeof setTimeout>;
    const refresh = async () => {
      const version = ++generation;
      const uid = currentUser;
      try {
        let guest: string[] = [];
        try { guest = readGuest(); } catch { if (!uid) throw Error("storage"); }
        if (!active || version !== generation) return;
        setGuestFavorites(guest);
        if (!uid) { setFavorites(guest); }
        else {
          const {data,error} = await db.from("catalog_favorites").select("activity_id").eq("user_id",uid);
          if (!active || version !== generation) return;
          if (error) throw error;
          setFavorites((data ?? []).map(row => row.activity_id));
        }
        setFavoritesError(""); setFavoritesReady(true);
      } catch { if (active && version === generation) { setFavoritesError("Nu am putut încărca favoritele. Reîncarcă pagina."); setFavoritesReady(false); } }
    };
    const {data:{subscription}} = db.auth.onAuthStateChange((_event,session) => {
      const uid = session?.user.id ?? null;
      if (initialized && uid === currentUser) return;
      initialized = true; currentUser = uid; generation++;
      setUserId(uid); setFavorites([]); setFavoritesReady(false); setSaving(false);
      clearTimeout(timer); timer = setTimeout(refresh,0);
    });
    const changed = () => { if (initialized) void refresh(); };
    window.addEventListener("storage",changed);
    window.addEventListener("kidscity-favorites-change",changed);
    window.addEventListener("focus",changed);
    return () => { active=false; clearTimeout(timer); subscription.unsubscribe(); window.removeEventListener("storage",changed); window.removeEventListener("kidscity-favorites-change",changed); window.removeEventListener("focus",changed); };
  }, [db]);
  const toggleFavorite = async (id: string) => {
    if (!favoritesReady || saving) return;
    setSaving(true);
    try {
      if (userId && favoritesOnly && guestFavorites.includes(id) && !favorites.includes(id)) {
        localStorage.setItem("kidscity-favorites-v1",JSON.stringify(readGuest().filter(v=>v!==id)));
      } else if (userId) {
        const result = favorites.includes(id)
          ? await db.from("catalog_favorites").delete().eq("user_id",userId).eq("activity_id",id)
          : await db.from("catalog_favorites").upsert({user_id:userId,activity_id:id},{onConflict:"user_id,activity_id",ignoreDuplicates:true});
        if (result.error) throw result.error;
        if (favorites.includes(id) && guestFavorites.includes(id)) {
          try { localStorage.setItem("kidscity-favorites-v1",JSON.stringify(readGuest().filter(v=>v!==id))); } catch {}
        }
      } else {
        const current = readGuest();
        const next = current.includes(id) ? current.filter(v => v !== id) : [...current,id];
        localStorage.setItem("kidscity-favorites-v1",JSON.stringify(next));
      }
      setFavoritesReady(false);
      window.dispatchEvent(new Event("kidscity-favorites-change"));
    } catch { setFavoritesError("Nu am putut salva modificarea. Încearcă din nou."); }
    finally { setSaving(false); }
  };
  const importGuest = async () => {
    if (!userId || saving || !favoritesReady) return;
    setSaving(true);
    try {
      const ids = [...new Set(readGuest())].filter(id => activities.some(a => String(a.id) === id));
      if (ids.length) {
        const {error} = await db.from("catalog_favorites").upsert(ids.map(activity_id=>({user_id:userId,activity_id})),{onConflict:"user_id,activity_id",ignoreDuplicates:true});
        if (error) throw error;
      }
      localStorage.setItem("kidscity-favorites-v1",JSON.stringify(readGuest().filter(id=>!ids.includes(id))));
      setFavoritesReady(false);
      window.dispatchEvent(new Event("kidscity-favorites-change"));
    } catch { setFavoritesError("Importul nu a putut fi finalizat. Încearcă din nou."); }
    finally { setSaving(false); }
  };
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [locality, setLocality] = useState("");
  const [category, setCategory] = useState("");
  const [playType,setPlayType]=useState("");
  const [age, setAge] = useState("");
  const [exactAge,setExactAge]=useState("");
  const [smartFree,setSmartFree]=useState(false);
  const [maxPrice, setMaxPrice] = useState("");
  const [scrollRequest, setScrollRequest] = useState(0);
  const [scrollTarget, setScrollTarget] = useState("activity-filters");
  const [entryMode, setEntryMode] = useState<"pending" | "browse" | "filtered">("pending");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearch(params.get("q") ?? "");
    setLocality(params.get("locality") ?? "");
    setCategory(params.get("category") ?? "");
    const requestedAge = params.get("age") ?? "";
    const validAge = ageOptions.some(o => o.label === requestedAge) ? requestedAge : "";
    setAge(validAge);
    const exact=params.get("exactAge")??"";setExactAge(/^\d{1,2}$/.test(exact)&&Number(exact)<=18?exact:"");
    const budget=params.get("maxPrice")??"";setMaxPrice(/^\d+$/.test(budget)?budget:"");setSmartFree(params.get("free")==="1");
    const direct = Boolean(params.get("category") || params.get("q") || params.get("locality") || validAge || exact || budget || params.get("free"));
    setEntryMode(direct ? "filtered" : "browse");
    if (direct) setScrollRequest(n => n + 1);
  }, []);

  useEffect(() => {
    if (scrollRequest > 0 && !loading && entryMode === "filtered") {
      const frame = requestAnimationFrame(() => document.getElementById(scrollTarget)?.scrollIntoView({ block: "start", behavior: "smooth" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [scrollRequest, loading, entryMode, scrollTarget]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const supabase = createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co", "sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r", { auth: { persistSession: false, autoRefreshToken: false } });
        const { data, error: queryError } = await supabase
          .from("activity_catalog_entries")
          .select("id,activity_title,slug,description,min_age_months,max_age_months,price_min_amount,price_max_amount,price_label,price_unit,provider_name,provider_website,contact_phone,source_url,schedule_text,duration_minutes,listing_status,status_note,category:categories(name,slug),location:localities(name)")
          .eq("is_visible", true)
          .neq("listing_status", "closed")
          .order("last_checked_at", { ascending: false });
        if (queryError) { console.error("KidsCity activity catalog query failed:", queryError); throw queryError; }
        if (active) setActivities((data ?? []).map((row: any) => ({ ...row, title: row.activity_title })) as Activity[]);
      } catch (caught) {
        console.error("KidsCity activity catalog load failed:", caught);
        if (active) {
          const issue = caught && typeof caught === "object" ? caught as { code?: string; message?: string; details?: string } : null;
          const diagnostic = [issue?.code, issue?.message || (caught instanceof Error ? caught.message : "Eroare de rețea sau browser")].filter(Boolean).join(" — ");
          setError(`Nu am putut încărca activitățile. Detalii: ${diagnostic}`);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const localities = useMemo(() => [...new Set([...fallbackLocalities, ...activities.map(a => a.location?.name).filter(Boolean) as string[]])].sort((a, b) => a.localeCompare(b, "ro")), [activities]);
  const categories = useMemo(() => {
    const values = new Map<string, string>();
    activities.forEach(a => { if (a.category?.slug && a.category.name) values.set(a.category.slug, a.category.name); });
    const merged = new Map(fallbackCategories.map(item => [item.slug, item]));
    values.forEach((name, slug) => merged.set(slug, { slug, name }));
    return [...merged.values()].sort((a, b) => a.name.localeCompare(b.name, "ro"));
  }, [activities]);

  const displayedFavorites = useMemo(()=>favoritesOnly ? [...new Set([...favorites,...guestFavorites])] : favorites,[favoritesOnly,favorites,guestFavorites]);
  const filtered = useMemo(() => activities.filter(a => {
    if (favoritesOnly) return displayedFavorites.includes(String(a.id));
    const term = normalizeSearch(search);
    const playPattern = /\b(?:loc(?:uri)? (?:de )?joaca|spati(?:u|i) (?:de )?joaca|playgrounds?|petreceri private)\b/;
    const playQuery = playPattern.test(term);
    const hay = normalizeSearch([a.title,a.description,a.provider_name,a.category?.name,a.location?.name].join(" "));
    const remaining = playQuery ? term.replace(playPattern,"").trim() : term;
    const matchesSearch = (!playQuery || playPattern.test(hay)) && catalogMatches(hay,remaining);
    const matchesPlayType = !playgroundOnly || !playType || (playType==="indoor" ? /\b(interior|indoor)\b/.test(hay) : playType==="outdoor" ? /\b(exterior|aer liber|outdoor)\b/.test(hay) : playType==="private" ? /petreceri private|exclusiv|rezervare privata/.test(hay) : playType==="free" ? /^(gratuit[ăe]?|intrare liberă|acces liber)$/i.test((a.price_label??"").trim()) || (a.price_min_amount===0&&a.price_max_amount===0) : /aventura|escalada|trambulin/.test(hay));
    const option = ageOptions.find(o => o.label === age);
    const matchesAge = !option || catalogAgeFit(a.min_age_months,a.max_age_months,option.min,option.max) !== "no";
    const explicitlyFree = (a.price_min_amount === 0 && a.price_max_amount === 0) || /^(gratuit[ăe]?|intrare liberă|acces liber|0\s*(lei|ron))\s*[.!]?$/i.test((a.price_label ?? "").trim());
    const matchesPrice = (!(freeOnly || smartFree) || explicitlyFree) && (!maxPrice || catalogBudgetFit(a.price_min_amount,a.price_max_amount,a.price_label,Number(maxPrice)) !== "no");
    return matchesPlayType && (!playgroundOnly || /loc(?:uri)? (?:de )?joaca|spatiu (?:de )?joaca|playground|petreceri private/.test(normalizeSearch([a.title,a.description,a.provider_name].join(' ')))) && (!favoritesOnly || favorites.includes(String(a.id))) && (!partyOnly || a.category?.slug === "petreceri-evenimente" || /\b(?:petreceri (?:private|aniversare|pentru copii|de copii)|pachete (?:de petrecere|aniversare)|aniversari (?:pentru copii|de copii)|organiz\w* (?:de )?(?:petreceri|aniversari))\b/.test(normalizeSearch([a.title,a.description].join(" ")))) && matchesSearch && (!locality || a.location?.name === locality) && (!category || a.category?.slug === category || (playQuery && category === "natura-aventura")) && matchesAge && (!exactAge || catalogAgeFit(a.min_age_months,a.max_age_months,Number(exactAge)*12,Number(exactAge)*12+11) !== "no") && matchesPrice;
  }).sort((a, b) => (playgroundOnly ? Number(b.slug === "animus-arena") - Number(a.slug === "animus-arena") : 0) || (freeOnly ? Number(isParkOrPlayground(a)) - Number(isParkOrPlayground(b)) : 0)), [activities, search, locality, category, age, maxPrice, freeOnly, partyOnly, playgroundOnly, playType, favoritesOnly, favorites, displayedFavorites, exactAge, smartFree]);

  const { confirmed, toConfirm } = useMemo(() => {
    const confirmed: Activity[] = [], toConfirm: Activity[] = [];
    const option = ageOptions.find(o => o.label === age);
    const ageRange = exactAge ? {min:Number(exactAge)*12,max:Number(exactAge)*12+11} : option;
    for (const activity of filtered) {
      const ageUnknown = !!ageRange && catalogAgeFit(activity.min_age_months,activity.max_age_months,ageRange.min,ageRange.max) === "unknown";
      const priceUnknown = !!maxPrice && catalogBudgetFit(activity.price_min_amount,activity.price_max_amount,activity.price_label,Number(maxPrice)) === "unknown";
      (ageUnknown || priceUnknown ? toConfirm : confirmed).push(activity);
    }
    return { confirmed, toConfirm };
  },[filtered,age,exactAge,maxPrice]);

  const grouped = useMemo(() => {
    const groups = new Map<string, Activity[]>();
    confirmed.forEach(activity => {
      const name = activity.category?.name ?? "Alte activități";
      groups.set(name, [...(groups.get(name) ?? []), activity]);
    });
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, "ro"));
  }, [confirmed]);

  const renderActivityCard = (activity: Activity) => (
    <article className="activity-card" key={activity.id}>
      {activity.slug === "animus-arena" && <div style={{padding:"0 17px"}}><Link className="activity-profile-button" href={`/furnizori/${providerSlug(activity.provider_name)}`} aria-label={`Vezi profilul ${activity.provider_name}`}>Vezi detalii și fotografii<ArrowRight size={18} aria-hidden="true"/></Link></div>}
      {activity.slug === "animus-arena" ? <AnimusPhotos/> : playgroundOnly ? <PlaygroundIllustration activity={activity}/> : providerMedia[activity.slug] ? <ProviderMedia activity={activity}/> : <div className="activity-card-art"><span>{activity.category?.name ?? "Activitate pentru copii"}</span><b>{activity.provider_name?.slice(0, 1).toLocaleUpperCase("ro") ?? "K"}</b></div>}
      <div className="activity-card-body"><div className="activity-card-heading"><span className="activity-provider">{activity.provider_name}</span><button type="button" disabled={!favoritesReady || saving} aria-pressed={displayedFavorites.includes(String(activity.id))} onClick={()=>toggleFavorite(String(activity.id))} style={{alignSelf:"flex-end",border:"1px solid #eee5f0",borderRadius:12,padding:"7px 10px",background:"#fff",color:"#7257d8",cursor:"pointer",font:"inherit"}}>{displayedFavorites.includes(String(activity.id))?"♥ Salvată":"♡ Salvează"}</button>
        </div>
        <h3>{activity.title}</h3>
        {activity.slug !== "animus-arena" && <Link className="activity-profile-button" href={`/furnizori/${providerSlug(activity.provider_name)}`} aria-label={`Vezi profilul ${activity.provider_name}`}>Vezi detalii<ArrowRight size={18} aria-hidden="true"/></Link>}
        <p>{activity.description}</p>
        <div className="activity-meta"><span><MapPin size={14}/>{activity.location?.name ?? "Locație de confirmat"}</span><span>{activity.min_age_months === 0 && activity.max_age_months === 216 ? "Vârsta se confirmă la organizator" : `${activity.min_age_months === 0 ? "De la 0 ani" : `De la ${Math.floor(activity.min_age_months / 12)} ani`} · până la ${Math.floor(activity.max_age_months / 12)} ani`}</span></div>
        {activity.schedule_text && <p className="activity-schedule">{activity.schedule_text}</p>}
        <div className="activity-card-bottom"><strong>{activity.price_label}</strong><span>{activity.duration_minutes ? `${activity.duration_minutes} min / ședință` : "Detalii la organizator"}</span></div>
        <p className="activity-catalog-note">{activity.status_note}</p>
        <div className="activity-card-links">
          {activity.provider_website && <a href={activity.provider_website} target="_blank" rel="noopener noreferrer"><LocalText>Site organizator</LocalText></a>}
          {activity.source_url && <a href={activity.source_url} target="_blank" rel="noopener noreferrer"><LocalText>Sursa informațiilor</LocalText></a>}
          {activity.contact_phone && <a href={`tel:${activity.contact_phone.replace(/[^+0-9]/g, "")}`}>Sună: {activity.contact_phone}</a>}
        </div>
      </div>
    </article>
  );
  const reset = () => { setPlayType(""); setSearch(""); setLocality(""); setCategory(""); setAge(""); setMaxPrice(""); setExactAge(""); setSmartFree(false); };

  return (
    <section className={compact ? "directory-section directory-compact" : "directory-section directory-full"} id="catalog-activitati">
      {favoritesOnly && <div style={{marginBottom:20}}><p>{!favoritesReady ? "Se verifică salvarea favoritelor…" : userId ? "Favoritele din cont sunt disponibile pe alte dispozitive. Cele din browser apar și aici." : "✓ Favoritele sunt salvate în acest browser."}</p>{!userId && <Link className="text-link" href="/autentificare">Intră în cont pentru sincronizare →</Link>}{userId && guestFavorites.length > 0 && <button className="filter-reset" disabled={saving || loading || !favoritesReady} onClick={importGuest}>Salvează în cont și favoritele din browser ({guestFavorites.length})</button>}</div>}{!favoritesOnly && !playgroundOnly && <div className="directory-heading">
        <div>
          <span className="eyebrow"><Sparkles size={14}/> CATALOG KIDSCITY</span>
          <h2>{partyOnly ? <>Locații și petreceri <span>din catalog</span></> : compact ? <>Descoperă activități <span>din apropiere</span></> : <>Găsește activitatea <span>potrivită</span></>}</h2>
          <p><LocalText>Explorează activități identificate în surse publice. Verifică direct cu organizatorul programul, tariful și locurile disponibile înainte de înscriere.</LocalText></p>
        </div>
        {compact && <Link className="text-link" href="/activitati">Vezi toate activitățile <ArrowRight size={16}/></Link>}
      </div>}

      <div style={favoritesOnly ? {display:"none",scrollMarginTop:"160px"} : {scrollMarginTop:"160px"}} className="directory-tools" id="activity-filters">
        <label className="directory-search"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={partyOnly?"Caută o locație pentru petreceri...":playgroundOnly?"Caută un loc de joacă după nume...":"Caută sport, dans, pictură sau furnizor..."} /></label>
        <label><span><LocalText>Localitate</LocalText></span><select value={locality} onChange={e => setLocality(e.target.value)}><option value="">Toate localitățile</option>{localities.map(v => <option key={v}>{v}</option>)}</select></label>
        {playgroundOnly && <label><span>Tip loc de joacă</span><select value={playType} onChange={e=>setPlayType(e.target.value)}><option value="">Toate tipurile</option><option value="indoor">Interior</option><option value="outdoor">Exterior</option><option value="private">Petreceri private</option><option value="free">Gratuit</option><option value="adventure">Aventură</option></select></label>}
        {!playgroundOnly && !partyOnly && <label><span><LocalText>Categorie</LocalText></span><select value={category} onChange={e => setCategory(e.target.value)}><option value="">Toate categoriile</option>{categories.map(v => <option key={v.slug} value={v.slug}>{v.name}</option>)}</select></label>}
        <label><span><LocalText>Vârsta copilului</LocalText></span><select value={age} onChange={e => {setAge(e.target.value);setExactAge("");}}><option value="">Orice vârstă</option>{ageOptions.map(v => <option key={v.label}>{v.label}</option>)}</select></label>
        {!freeOnly && <label><span><LocalText>Buget maxim</LocalText></span><select value={maxPrice} onChange={e => setMaxPrice(e.target.value)}><option value="">Orice buget</option>{maxPrice && !["50","100","150","250","350","400"].includes(maxPrice) && <option value={maxPrice}>Până la {maxPrice} lei</option>}<option value="50">Până la 50 lei</option><option value="100">Până la 100 lei</option><option value="150">Până la 150 lei</option><option value="250">Până la 250 lei</option><option value="350">Până la 350 lei</option><option value="400">Până la 400 lei</option></select></label>}
        <button type="button" className="filter-reset" onClick={()=>{setEntryMode("filtered");setScrollTarget("activity-results");setScrollRequest(n=>n+1);}}><LocalText>Vezi rezultatele ↓</LocalText></button><button className="filter-reset" onClick={reset}><SlidersHorizontal size={15}/> Resetează</button>
      </div>

      {!favoritesOnly && !playgroundOnly && !partyOnly && !freeOnly && !compact && entryMode === "browse" && <section aria-label="Alege categoria" style={{margin:"0 0 24px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:"clamp(10px,2vw,20px)"}}>
          {[
            {name:"Sport și mișcare",detail:"Fotbal, înot, tenis, gimnastică",slug:"sport-miscare",q:"",image:"sport-miscare",emoji:"⚽"},
            {name:"Dans și balet",detail:"Dans modern, balet",slug:"",q:"dans",image:"dans-balet",emoji:"💃"},
            {name:"Artă și creativitate",detail:"Pictură, desen, modelaj",slug:"arta-creativitate",q:"",image:"arta-creativitate",emoji:"🎨"},
            {name:"Muzică și canto",detail:"Instrumente și voce",slug:"muzica",q:"",image:"muzica-canto",emoji:"🎵"},
            {name:"Limbi străine",detail:"Engleză, germană, franceză",slug:"limbi-straine",q:"",image:"limbi-straine",emoji:"🌍"},
            {name:"Robotică și tehnologie",detail:"Programare și STEM",slug:"educatie-stem",q:"",image:"robotica-tehnologie",emoji:"🤖"},
            {name:"Educație și dezvoltare",detail:"Învățare și descoperire",slug:"educatie-stem",q:"",image:"educatie-dezvoltare",emoji:"📚"},
            {name:"Teatru și actorie",detail:"Expresivitate și scenă",slug:"",q:"teatru",image:"teatru-actorie",emoji:"🎭"}
          ].map(item=><button type="button" key={item.name} onClick={()=>{reset();setCategory(item.slug);setSearch(item.q);setEntryMode("filtered");setScrollTarget("activity-filters");setScrollRequest(n=>n+1);}} style={{display:"flex",flexDirection:"column",minWidth:0,overflow:"hidden",borderRadius:22,background:"#fff",border:"1px solid #eee5f0",boxShadow:"0 4px 12px #34294b14",color:"#211b42",padding:0,textAlign:"left",cursor:"pointer",font:"inherit"}}>
            <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",overflow:"hidden"}}><Image src={`https://nwjbqulxdzjsswrbkbsh.supabase.co/storage/v1/object/public/kidscity-images/Untitled%20folder/Untitled%20folder/${item.image}.webp`} alt="" unoptimized fill sizes="(max-width:768px) 50vw, 560px" style={{objectFit:"cover"}}/></div>
            <div style={{display:"flex",alignItems:"center",gap:8,padding:"clamp(8px,1.5vw,16px)",flex:1}}><span aria-hidden="true" style={{fontSize:22}}>{item.emoji}</span><div style={{minWidth:0,flex:1}}><strong style={{display:"block",fontSize:"clamp(13px,2vw,20px)",lineHeight:1.25}}>{item.name}</strong><small style={{display:"block",color:"#62596e",marginTop:4,lineHeight:1.35}}>{item.detail}</small></div><ArrowRight size={16} style={{flexShrink:0,color:"#7139e8"}}/></div>
          </button>)}
        </div>
        <button type="button" className="filter-reset" style={{marginTop:16}} onClick={()=>{reset();setEntryMode("filtered");setScrollRequest(n=>n+1);}}>Vezi toate cursurile <ArrowRight size={16}/></button>
      </section>}
      {!favoritesOnly && !playgroundOnly && !partyOnly && !freeOnly && !compact && entryMode === "filtered" && <Link className="text-link" href="/activitati" onClick={() => { reset(); setEntryMode("browse"); }}>Explorează toate categoriile <ArrowRight size={16}/></Link>}

      {!favoritesOnly && !playgroundOnly && !partyOnly && !freeOnly && !compact && <div style={{display:"flex",flexWrap:"wrap",gap:10,alignItems:"center",margin:"16px 0 24px"}}><strong style={{color:"#7456d8"}}><LocalText>Cursuri și activități regulate</LocalText></strong><Link href="/evenimente" style={{color:"#7456d8",fontWeight:700,textDecoration:"underline"}}><LocalText>Spectacole și ateliere de o zi →</LocalText></Link></div>}
      {favoritesError && <p role="alert">{favoritesError}</p>}{!favoritesOnly && <p><Link href="/favorite" className="text-link">♥ Favoritele mele ({favorites.length})</Link></p>}{(exactAge || smartFree) && <p>Filtre Busola: {exactAge ? exactAge+" ani " : ""}{smartFree?"· Gratuit":""} <button type="button" className="filter-reset" onClick={()=>{setExactAge("");setSmartFree(false);}}><LocalText>Elimină filtrele Busola</LocalText></button></p>}<div className="directory-results-head" id="activity-results" aria-live="polite" style={{scrollMarginTop:"180px"}}><strong>{loading ? "Se încarcă activitățile..." : error ? "Activitățile nu au putut fi verificate" : playgroundOnly ? `${filtered.length} ${filtered.length===1?"loc de joacă găsit":"locuri de joacă găsite"}` : `${filtered.length} ${filtered.length === 1 ? "activitate găsită" : "activități găsite"}`}</strong><span><LocalText>Activități din surse publice · confirmare directă necesară</LocalText></span></div>{!loading && !error && toConfirm.length > 0 && <p role="status" style={{margin:"8px 0 16px"}}>{confirmed.length} se încadrează în filtre · {toConfirm.length} cu informații de confirmat la organizator.</p>}
      {loading ? <div className="directory-state"><LoaderCircle className="spin" size={25}/> Încărcăm opțiunile pentru familia ta...</div> :
        error ? <div className="directory-state directory-error">{error}</div> :
        favoritesOnly && !favoritesReady ? <p>{favoritesError ? "Reîncarcă pagina pentru a încerca din nou." : "Se încarcă favoritele..."}</p> : favoritesOnly && displayedFavorites.length === 0 ? <div className="directory-state"><strong><LocalText>Nu ai salvat încă activități.</LocalText></strong><Link href="/activitati"><LocalText>Explorează activitățile →</LocalText></Link></div> : filtered.length === 0 ? <div className="directory-state"><strong>{locality ? `Nu am găsit rezultate în ${locality} pentru aceste filtre.` : playgroundOnly ? "Nu am găsit locuri de joacă pentru aceste filtre." : "Momentan nu am găsit activități pentru aceste filtre."}</strong><span>{locality ? "Încearcă să elimini un filtru sau să alegi o altă localitate." : "Încearcă o altă categorie sau resetează filtrele."}</span><button className="filter-reset" onClick={reset}><LocalText>Resetează filtrele</LocalText></button></div> :
        compact ? <div className="directory-category-list">{grouped.map(([name, items]) => (
          <section className="directory-category" key={name}>
            <div className="directory-category-heading"><h3>{name}</h3><span>{items.length} {items.length === 1 ? "activitate" : "activități"}</span></div>
            <div className="activity-grid">{items.map(renderActivityCard)}</div>
          </section>
        ))}</div> : confirmed.length > 0 ? <div className="activity-grid">{confirmed.map(renderActivityCard)}</div> : null
      }
      {!loading && !error && toConfirm.length > 0 && <section aria-labelledby="activity-unconfirmed-title" style={{marginTop:24}}>
        <h2 id="activity-unconfirmed-title">Alte opțiuni – de confirmat ({toConfirm.length})</h2>
        <p>Vârsta sau tariful nu sunt precizate suficient pentru filtrele alese. Aceste rezultate nu sunt garanții că activitatea se încadrează în buget ori în grupa de vârstă.</p>
        <div className="activity-grid">{toConfirm.map(renderActivityCard)}</div>
      </section>}
      {compact && filtered.length > 6 && <div className="directory-more"><Link className="button" href="/activitati">Vezi toate cele {filtered.length} activități <ArrowRight size={16}/></Link></div>}
      {!loading && !error && activities.length === 0 && <p className="directory-footnote">Catalogul se completează din informații publice; fiecare organizator trebuie să confirme tariful, orarul și disponibilitatea actuală.</p>}
    </section>
  );
}
