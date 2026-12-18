// The dates match the KidsCity school calendar for Timiș, school year 2026–2027.
export const WINTER_START = "2026-12-23";
export const WINTER_END = "2027-01-10";
export const WINTER_PROMO_START = "2026-12-15";
export const WINTER_LABEL = "23 decembrie 2026 – 10 ianuarie 2027";
export const WINTER_PATH = "/vacanta-de-iarna";
export const isWinterPromo = (date: string) => date >= WINTER_PROMO_START && date <= WINTER_END;
export type WinterDay = { date: string; title: string; homeSlug: string; homeTip: string; outingTitle: string; outingHref: string; outingTip: string };
export const winterDays: WinterDay[] = [
  {
    "date": "2026-12-23",
    "title": "Începe aventura de iarnă",
    "homeSlug": "povestea-din-trei-imagini",
    "homeTip": "Inventați împreună o poveste cu trei imagini despre vacanța care începe.",
    "outingTitle": "Luminițe și plimbare de seară",
    "outingHref": "/evenimente-speciale",
    "outingTip": "Căutați decorațiunile din oraș și verificați programul evenimentelor de sezon. O plimbare este o idee fără bilet."
  },
  {
    "date": "2026-12-24",
    "title": "Ajunul în familie",
    "homeSlug": "umbrele-pe-perete",
    "homeTip": "Transformați peretele într-un mic teatru de umbre, cu un adult aproape.",
    "outingTitle": "Plimbare în cartier",
    "outingHref": "/locuri-de-joaca/exterior",
    "outingTip": "Alegeți un traseu scurt, când vremea permite; nu este nevoie de rezervare pentru o simplă plimbare."
  },
  {
    "date": "2026-12-25",
    "title": "Crăciun în tihnă",
    "homeSlug": "pictura-cu-apa",
    "homeTip": "O pauză liniștită cu apă și pensulă între momentele petrecute în familie.",
    "outingTitle": "Aer curat împreună",
    "outingHref": "/locuri-de-joaca/exterior",
    "outingTip": "Ieșiți la o plimbare scurtă în apropiere, dacă vremea e potrivită. Programul locațiilor private poate fi diferit de sărbători."
  },
  {
    "date": "2026-12-26",
    "title": "Ritm și voie bună",
    "homeSlug": "dans-inghetat",
    "homeTip": "Alegeți o melodie preferată și dansați până când se oprește muzica.",
    "outingTitle": "Patinaj pe role la interior",
    "outingHref": "/furnizori/roller-dreams-dumbravita",
    "outingTip": "Descoperiți oferta Roller Dreams; confirmați programul de sărbători, tariful și regulile de acces."
  },
  {
    "date": "2026-12-27",
    "title": "Micii exploratori",
    "homeSlug": "harta-comorii",
    "homeTip": "Desenați o hartă cu o comoară ascunsă în casă.",
    "outingTitle": "Joacă la interior",
    "outingHref": "/furnizori/magic-town",
    "outingTip": "Descoperiți Magic Town, decorurile și facilitățile; verificați programul și disponibilitatea înainte de plecare."
  },
  {
    "date": "2026-12-28",
    "title": "Laborator de iarnă",
    "homeSlug": "gheata-se-topeste",
    "homeTip": "Observați în ritmul vostru cum se topește gheața, cu ajutorul unui adult.",
    "outingTitle": "Muzeu sau experiență interactivă",
    "outingHref": "/ghid-familie/ploaie",
    "outingTip": "Alegeți o activitate indoor din ghid și verificați dacă organizatorul este deschis."
  },
  {
    "date": "2026-12-29",
    "title": "Povești ca la cinema",
    "homeSlug": "benzi-desenate",
    "homeTip": "Desenați șase cadre pentru o poveste de iarnă.",
    "outingTitle": "Film pentru întreaga familie",
    "outingHref": "/cinema-pentru-copii",
    "outingTip": "Consultați programul cinema și alegeți un film potrivit vârstei. Tarifele sunt la cinematograf."
  },
  {
    "date": "2026-12-30",
    "title": "Provocarea constructorilor",
    "homeSlug": "pod-din-hartie",
    "homeTip": "Explorați cum forma hârtiei schimbă rezistența unui pod mic.",
    "outingTitle": "Atelier de artă sau STEM",
    "outingHref": "/activitati/robotica-stem",
    "outingTip": "Căutați un atelier disponibil în vacanță; cursurile obișnuite pot avea pauză."
  },
  {
    "date": "2026-12-31",
    "title": "Revelion cu zâmbete",
    "homeSlug": "ritm-cu-palmele",
    "homeTip": "Compuneți un ritm de petrecere și încercați să îl reproduceți pe rând.",
    "outingTitle": "Evenimente pentru familii",
    "outingHref": "/evenimente?date=2026-12-31",
    "outingTip": "Consultați calendarul zilei și acordați atenție vârstei recomandate, accesului și orei de final."
  },
  {
    "date": "2027-01-01",
    "title": "O zi fără grabă",
    "homeSlug": "perechi-sosete",
    "homeTip": "Un joc simplu de asociere, potrivit unui început de an relaxat.",
    "outingTitle": "Plimbare în natură",
    "outingHref": "/locuri-de-joaca/exterior",
    "outingTip": "Explorați un parc sau un traseu liniștit aproape de casă, în funcție de vreme."
  },
  {
    "date": "2027-01-02",
    "title": "Mișcare în familie",
    "homeSlug": "oglinda-miscarilor",
    "homeTip": "Unul inventează mișcări ușoare, ceilalți le reproduc ca într-o oglindă.",
    "outingTitle": "Roller Disco",
    "outingHref": "/furnizori/roller-dreams-dumbravita",
    "outingTip": "Verificați disponibilitatea pentru patinaj, echipamentul și condițiile de acces."
  },
  {
    "date": "2027-01-03",
    "title": "Jocuri interactive",
    "homeSlug": "stafeta-obiectelor",
    "homeTip": "Încercați o ștafetă blândă cu obiecte ușoare, fără alergare în spații aglomerate.",
    "outingTitle": "ANIMUS Arena",
    "outingHref": "/furnizori/animus-arena",
    "outingTip": "Explorați jocurile interactive pe podea LED; verificați direct vârsta minimă, tariful și rezervarea."
  },
  {
    "date": "2027-01-04",
    "title": "Arhitecți pentru o zi",
    "homeSlug": "design-camera",
    "homeTip": "Imaginați și desenați camera de vis, folosind forme și culori.",
    "outingTitle": "Joacă și ateliere creative",
    "outingHref": "/activitati/arta",
    "outingTip": "Alegeți o experiență creativă din catalog; cereți confirmarea programului de vacanță."
  },
  {
    "date": "2027-01-05",
    "title": "Detectivii vremii",
    "homeSlug": "observator-vreme",
    "homeTip": "Notați vremea zilei și comparați ce observați pe fereastră.",
    "outingTitle": "O ieșire în aer liber",
    "outingHref": "/gratuit",
    "outingTip": "Descoperiți opțiuni cu acces gratuit indicat în catalog. Verificați condițiile de acces."
  },
  {
    "date": "2027-01-06",
    "title": "O zi de imaginație",
    "homeSlug": "vanatoarea-formelor",
    "homeTip": "Căutați cercuri, pătrate și alte forme prin casă.",
    "outingTitle": "Explorați un loc nou",
    "outingHref": "/locuri-de-joaca/interior",
    "outingTip": "Alegeți o locație de joacă indoor în funcție de vârstă, buget și disponibilitate."
  },
  {
    "date": "2027-01-07",
    "title": "Misiune secretă",
    "homeSlug": "cod-secret",
    "homeTip": "Scrieți un mesaj codificat și încercați să îl descifrați împreună.",
    "outingTitle": "Misiunile secrete ale lui Kiki",
    "outingHref": "/activitati-acasa/misiunile-lui-kiki",
    "outingTip": "Alternativă de acasă: alegeți o misiune de logică potrivită vârstei."
  },
  {
    "date": "2027-01-08",
    "title": "Micii povestitori",
    "homeSlug": "detectivul-cuvintelor",
    "homeTip": "Transformați alegerea cuvintelor într-un joc de familie.",
    "outingTitle": "Spectacol sau bibliotecă",
    "outingHref": "/evenimente?date=2027-01-08",
    "outingTip": "Căutați în calendar spectacole și activități publicate; consultați sursa pentru program."
  },
  {
    "date": "2027-01-09",
    "title": "Ultimul weekend de vacanță",
    "homeSlug": "planificam-excursie-imaginara",
    "homeTip": "Alegeți o destinație imaginară și desenați traseul împreună.",
    "outingTitle": "Excursie în familie",
    "outingHref": "/weekend",
    "outingTip": "Inspirați-vă din ghidul regional. Alegeți o destinație doar după verificarea traseului, vremii și programului."
  },
  {
    "date": "2027-01-10",
    "title": "Ne pregătim de școală",
    "homeSlug": "magazinul-imaginar",
    "homeTip": "Jucați-vă de-a magazinul, alcătuiți o listă și pregătiți ghiozdanul fără grabă.",
    "outingTitle": "Idei pentru pachețelul școlar",
    "outingHref": "/bucataria-kids/pachetel-scoala",
    "outingTip": "Alegeți împreună câteva rețete pentru săptămâna de școală."
  }
];
