import type { Metadata } from "next";

export const SITE_ORIGIN = "https://www.kidscityapp.ro";

// Only public, substantive pages; exclude account, authentication, forms and legal pages.
export const PUBLIC_SITEMAP_PATHS = [
  "/",
  "/baby",
  "/activitati",
  "/activitati-acasa",
  "/bucataria-kids",
  "/bucataria-kids/planificator",
  "/bucataria-kids/pachetel-scoala",
  "/locuri-de-joaca/interior",
  "/locuri-de-joaca/exterior",
  "/activitati/sport",
  "/activitati/arta",
  "/activitati/robotica-stem",
  "/aniversari",
  "/aniversari/planificator",
  "/cinema-pentru-copii",
  "/despre-noi",
  "/evenimente",
  "/evenimente-speciale",
  "/vacanta-de-iarna",
  "/furnizori",
  "/ghid-familie/ianuarie",
  "/ghid-familie",
  "/ghid-familie/concursuri",
  "/ghid-familie/locuri",
  "/ghid-familie/ploaie",
  "/ghid-familie/specialisti",
  "/ghid-familie/tabere",
  "/gratuit",
  "/harta",
  "/locuri-de-joaca",
  "/pentru-furnizori",
  "/sanatate",
  "/sanatate/medici",
  "/sanatate/stomatologie",
  "/scoala",
  "/scoala/calendar",
  "/scoala/comper",
  "/scoala/fise",
  "/scoala/gazeta-matematica",
  "/scoala/manuale",
  "/scoala/pregatitoare",
  "/scoala/programa",
  "/weekend",
] as const;

const PAGE_SEO: Record<(typeof PUBLIC_SITEMAP_PATHS)[number], [string, string]> = {
  "/": [
    "Activități, locuri de joacă și evenimente pentru copii în Timișoara | KidsCity",
    "Descoperă cursuri, locuri de joacă, evenimente, excursii și idei pentru copii în Timișoara și împrejurimi. Găsește activitatea potrivită familiei tale."
  ],
  "/locuri-de-joaca/interior": ["Locuri de joacă indoor în Timișoara | KidsCity", "Descoperă locuri de joacă la interior în Timișoara și împrejurimi: jocuri interactive, centre de aventură și spații pentru petreceri. Vezi profilurile."],
  "/locuri-de-joaca/exterior": ["Locuri de joacă în aer liber și parcuri | KidsCity Timișoara", "Explorează parcuri și spații de joacă în aer liber din Timișoara, Ghiroda, Moșnița și împrejurimi, cu informații despre acces și facilități."],
  "/activitati/sport": ["Sport și cursuri sportive pentru copii în Timișoara | KidsCity", "Găsește cluburi și cursuri sportive pentru copii în Timișoara și împrejurimi: înot, fotbal, dans, arte marțiale și alte activități."],
  "/activitati/arta": ["Artă și ateliere creative pentru copii în Timișoara | KidsCity", "Descoperă cursuri de artă, pictură, desen și ateliere creative pentru copii în Timișoara și împrejurimi. Explorează furnizorii din catalog."],
  "/activitati/robotica-stem": ["Robotică și STEM pentru copii în Timișoara | KidsCity", "Explorează furnizori de cursuri de robotică, programare, știință și activități educaționale pentru copii în Timișoara și împrejurimi."],
  "/bucataria-kids/pachetel-scoala": ["Pachețel pentru școală – rețete și idei pentru copii | KidsCity", "Idei de pachețel pentru școală cu ingrediente, alergeni, timp de preparare și inspirație de luni până vineri."],
  "/bucataria-kids/planificator": ["Planificator meniu săptămânal și listă de cumpărături | KidsCity", "Organizează mesele și pachețelul școlar folosind rețetele KidsCity. Creează o listă de ingrediente și bifează cumpărăturile de pe telefon."],
  "/bucataria-kids": ["Bucătăria KidsCity – Rețete pentru copii pe vârste", "Idei de rețete pentru copii: diversificare, mic dejun, prânz, cină, gustări și pachețel școlar, cu ingrediente și pași de preparare."],
  "/activitati-acasa": ["Activități acasă pentru copii – jocuri și idei creative | KidsCity", "40 de activități pentru copii acasă: artă, experimente, mișcare și învățare prin joacă. Filtrează după vârstă, materiale, durată și cost."],
  "/baby": ["KidsCity Baby | Activități pentru 0–3 ani în Timișoara","Alege vârsta în luni și descoperă activități locale, jocuri acasă și servicii pentru familii."],
  "/activitati": [
    "Activități și cursuri pentru copii în Timișoara | KidsCity",
    "Găsește cursuri de sport, muzică, artă, robotică, limbi străine și activități pentru copii în Timișoara și localitățile din apropiere."
  ],
  "/aniversari/planificator": ["Planificator petrecere copii – buget și invitații gratuite | KidsCity", "Organizează aniversarea copilului: calculator de buget, listă de invitați și cumpărături, tematici pe vârste, locuri de petrecere și invitații digitale gratuite."],
  "/aniversari": [
    "Aniversări și petreceri pentru copii în Timișoara | KidsCity",
    "Explorează locații de petreceri, animatori, torturi, decoruri și fotografi pentru aniversări de copii în Timișoara și împrejurimi."
  ],
  "/cinema-pentru-copii": [
    "Cinema pentru copii în Timișoara | KidsCity",
    "Consultă calendarul filmelor și proiecțiilor pentru copii și familie din Timișoara. Verifică orele și disponibilitatea la cinematograf."
  ],
  "/despre-noi": [
    "Despre KidsCity – Portalul familiilor din Timișoara",
    "Află cum funcționează KidsCity, portalul local care aduce împreună părinții, activitățile și furnizorii de servicii pentru copii."
  ],
  "/evenimente": [
    "Evenimente pentru copii în Timișoara | KidsCity",
    "Descoperă evenimente, spectacole, ateliere și activități de familie în Timișoara și împrejurimi. Explorează calendarul KidsCity."
  ],
  "/vacanta-de-iarna": ["Vacanța de iarnă 2026–2027 cu copiii în Timișoara | KidsCity", "Calendarul vacanței de iarnă 23 decembrie – 10 ianuarie: 19 zile cu idei de joacă acasă, activități gratuite, ieșiri și evenimente pentru copii în Timișoara."],
  "/evenimente-speciale": [
    "Evenimente de sezon și sărbători pentru copii | KidsCity",
    "Descoperă târguri, spectacole, ateliere și evenimente de sărbători pentru copii și familii în Timișoara și împrejurimi."
  ],
  "/furnizori": [
    "Furnizori de activități pentru copii în Timișoara | KidsCity",
    "Explorează furnizorii locali de cursuri, locuri de joacă, educație, sport și evenimente pentru copii. Descoperă informații și surse de contact."
  ],
  "/ghid-familie/ianuarie": ["Ianuarie 2027 cu copiii în Timișoara | KidsCity", "Ghid pentru familii cu ateliere, înot, echitație, aniversări, servicii pentru copii și activități gratuite."],
  "/ghid-familie": [
    "Ghidul familiei – Idei și activități pentru copii | KidsCity",
    "Găsește idei de vacanță, activități la interior, locuri prietenoase cu familia și resurse educaționale pentru părinți și copii."
  ],
  "/ghid-familie/concursuri": [
    "Concursuri și olimpiade școlare | KidsCity",
    "Consultă surse oficiale pentru concursuri, olimpiade școlare, regulamente și calendare relevante pentru elevi din Timiș și România."
  ],
  "/ghid-familie/locuri": [
    "Locuri prietenoase cu familiile în Timișoara | KidsCity",
    "Descoperă restaurante și spații potrivite pentru ieșiri cu copiii în Timișoara și împrejurimi, cu informații utile și surse."
  ],
  "/ghid-familie/ploaie": [
    "Ce facem cu copiii când plouă în Timișoara? | KidsCity",
    "Idei de activități la interior pentru zilele ploioase: muzee, experiențe interactive, cinema, ateliere și locuri de joacă."
  ],
  "/ghid-familie/specialisti": [
    "Specialiști și sprijin educațional pentru copii | KidsCity",
    "Descoperă surse și servicii de consiliere, logopedie și orientare educațională pentru copii și familii din Timiș."
  ],
  "/ghid-familie/tabere": [
    "Tabere și activități în vacanțele copiilor | KidsCity",
    "Explorează idei de tabere, activități de vacanță și experiențe pentru copii, cu informații despre organizatori și înscrieri."
  ],
  "/gratuit": [
    "Activități gratuite pentru copii în Timișoara | KidsCity",
    "Descoperă locuri de joacă, activități și evenimente cu acces gratuit indicat în catalogul KidsCity. Confirmă condițiile la organizator."
  ],
  "/harta": [
    "Harta activităților și locurilor de joacă în Timișoara | KidsCity",
    "Explorează pe hartă activități, cursuri și locuri de joacă pentru copii din Timișoara și împrejurimi, filtrate după categorie și localitate."
  ],
  "/locuri-de-joaca": [
    "Locuri de joacă pentru copii în Timișoara | KidsCity",
    "Descoperă locuri de joacă interioare și exterioare, spații de petreceri și experiențe pentru copii în Timișoara și împrejurimi."
  ],
  "/pentru-furnizori": [
    "Promovează activitățile pentru copii pe KidsCity",
    "Află cum poți înscrie locația și activitățile tale în catalogul KidsCity, pentru a ajunge la familiile din Timișoara și împrejurimi."
  ],
  "/sanatate": [
    "Medici și sănătate pentru copii în Timișoara | KidsCity",
    "Ghid informativ cu specialități pediatrice, clinici, servicii stomatologice și surse de programare pentru copii în Timișoara și Timiș."
  ],
  "/sanatate/medici": [
    "Medici și specialiști pentru copii în Timișoara | KidsCity",
    "Consultă directorul informativ de medici și specialiști pentru copii, filtrează după specialitate și verifică datele la furnizor."
  ],
  "/sanatate/stomatologie": [
    "Stomatologie pediatrică în Timișoara | KidsCity",
    "Explorează informații despre cabinete și servicii stomatologice pentru copii. Confirmă serviciile și programările direct la cabinet."
  ],
  "/scoala": [
    "KidsCity Școală – Calendar și resurse educaționale",
    "Descoperă calendarul școlar, fișe de lucru, manuale, concursuri și informații utile pentru elevi și părinți."
  ],
  "/scoala/calendar": [
    "Calendar școlar – Vacanțe și module | KidsCity",
    "Consultă datele importante ale anului școlar, modulele și vacanțele pentru planificarea activităților familiei."
  ],
  "/scoala/comper": [
    "COMPER – Teste și bareme de matematică | KidsCity",
    "Consultă resursele și subiectele oficiale COMPER la matematică, organizate pe clase, ani și etape."
  ],
  "/scoala/fise": [
    "Fișe educaționale gratuite pentru copii | KidsCity",
    "Explorează fișe și exerciții educaționale, organizate după nivel și materie, pentru activități de învățare acasă."
  ],
  "/scoala/gazeta-matematica": [
    "Gazeta Matematică Junior – Concursuri și probleme | KidsCity",
    "Descoperă teste, bareme și resurse pentru concursurile Gazeta Matematică Junior și exersarea matematicii."
  ],
  "/scoala/manuale": [
    "Manuale școlare digitale | KidsCity",
    "Găsește acces la surse de manuale digitale și resurse pentru materiile școlare, utile elevilor și părinților."
  ],
  "/scoala/pregatitoare": [
    "Clasa pregătitoare – Resurse și exerciții | KidsCity",
    "Explorează activități și resurse educaționale pentru clasa pregătitoare, cu idei de exersare adecvate nivelului."
  ],
  "/scoala/programa": [
    "Programa școlară și resurse oficiale | KidsCity",
    "Consultă informații despre programa școlară și surse oficiale utile părinților pentru orientarea în parcursul educațional."
  ],
  "/weekend": [
    "Weekend cu copiii – Excursii din Timișoara | KidsCity",
    "Descoperă destinații pentru excursii de familie cu plecare din Timișoara, în România, Ungaria și Serbia. Filtrează după tipul experienței."
  ]
};

export function pageSeo(path: (typeof PUBLIC_SITEMAP_PATHS)[number]): Metadata {
  const [title, description] = PAGE_SEO[path];
  return { title, description, alternates: { canonical: path }, openGraph: { type: "website", locale: "ro_RO", siteName: "KidsCity", url: new URL(path, SITE_ORIGIN), title, description }, twitter: { card: "summary", title, description } };
}
