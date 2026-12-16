import { relationName, type CatalogActivity, type CatalogProvider } from "@/lib/provider-catalog";
import { approvedPlayRank, isRelatedIndoorPlay } from "@/lib/approved-play-venues";

export const themeGuides = [
  {
    "key": "interior",
    "path": "/locuri-de-joaca/interior",
    "label": "Locuri de joacă la interior",
    "title": "Locuri de joacă la interior în Timișoara",
    "intro": "Când vremea nu permite o ieșire în parc, un spațiu de joacă la interior poate fi o alternativă potrivită. Aici găsești locațiile din catalog care menționează explicit joaca indoor, inclusiv săli interactive și spații de petreceri. Am inclus și o alternativă recreativă la interior: patinaj pe role. Unele primesc vizitatori individuali, altele funcționează doar cu rezervare.",
    "tips": [
      "Întreabă dacă se poate intra fără rezervare sau dacă spațiul este dedicat petrecerilor private.",
      "Verifică intervalele de vârstă, durata sesiunii, eventualele reguli pentru șosete și accesul însoțitorilor.",
      "Confirmă tariful actual, mai ales în weekend și în zilele de vacanță."
    ],
    "parent": "/locuri-de-joaca",
    "parentLabel": "Toate locurile de joacă",
    "icon": "🏠"
  },
  {
    "key": "exterior",
    "path": "/locuri-de-joaca/exterior",
    "label": "Locuri de joacă în aer liber",
    "title": "Locuri de joacă în aer liber și parcuri în Timișoara",
    "intro": "Pentru o plimbare, o oră de joacă după școală sau o ieșire în familie, există parcuri publice și spații de joacă private în aer liber. Lista include locațiile care menționează joaca în aer liber, în grădină sau în natură, precum și parcurile publice cu zone de joacă din catalog.",
    "tips": [
      "Consultă condițiile de acces: unele parcuri sunt gratuite, iar spațiile private pot necesita rezervare.",
      "Verifică dacă sunt disponibile zone de umbră, toalete și echipamente potrivite vârstei copilului.",
      "Confirmă starea facilităților și programul înainte de deplasare, mai ales după vreme nefavorabilă."
    ],
    "parent": "/locuri-de-joaca",
    "parentLabel": "Toate locurile de joacă",
    "icon": "🌳"
  },
  {
    "key": "sport",
    "path": "/activitati/sport",
    "label": "Sport și mișcare",
    "title": "Sport pentru copii în Timișoara și împrejurimi",
    "intro": "De la primele ore de mișcare până la antrenamentele regulate, catalogul KidsCity reunește cluburi și instructori de sport pentru copii. Explorează disciplinele și furnizorii locali pentru a găsi o activitate potrivită intereselor, vârstei și programului familiei.",
    "tips": [
      "Întreabă ce grupe de vârstă și niveluri de experiență sunt disponibile.",
      "Verifică dacă este posibilă o ședință de probă și ce echipament este necesar.",
      "Compară frecvența antrenamentelor, locația și costurile abonamentului."
    ],
    "parent": "/activitati",
    "parentLabel": "Toate activitățile și cursurile",
    "icon": "⚽"
  },
  {
    "key": "arta",
    "path": "/activitati/arta",
    "label": "Artă și creativitate",
    "title": "Cursuri de artă și ateliere creative pentru copii în Timișoara",
    "intro": "Activitățile creative oferă copiilor ocazia să experimenteze materiale, tehnici și idei noi. Această selecție reunește furnizorii din categoria Artă și creativitate a catalogului KidsCity, de la cursuri regulate la ateliere și experiențe artistice.",
    "tips": [
      "Întreabă dacă atelierul se desfășoară individual sau în grup și care este vârsta recomandată.",
      "Verifică dacă materialele sunt incluse în preț și dacă există sesiuni de probă.",
      "Confirmă calendarul atelierelor și înscrierea înainte de participare."
    ],
    "parent": "/activitati",
    "parentLabel": "Toate activitățile și cursurile",
    "icon": "🎨"
  },
  {
    "key": "stem",
    "path": "/activitati/robotica-stem",
    "label": "Robotică, STEM și educație",
    "title": "Robotică, STEM și activități educaționale pentru copii în Timișoara",
    "intro": "Știința, tehnologia, ingineria și matematica pot fi explorate prin proiecte practice și jocuri. În acest ghid găsești furnizorii categoriei Educație și STEM din KidsCity, inclusiv activități de robotică și programare acolo unde acestea sunt menționate în catalog, alături de alte cursuri educaționale.",
    "tips": [
      "Verifică nivelul de dificultate și vârsta de la care se pot înscrie copiii.",
      "Întreabă ce proiecte sau materiale sunt folosite și dacă este necesar un dispozitiv propriu.",
      "Confirmă formatul cursului, durata, costurile și disponibilitatea grupelor."
    ],
    "parent": "/activitati",
    "parentLabel": "Toate activitățile și cursurile",
    "icon": "🤖"
  }
] as const;
export type ThemeKey = (typeof themeGuides)[number]["key"];

const norm = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function matchesTheme(row: CatalogActivity, key: ThemeKey): boolean {
  const cat = relationName(row.category);
  if (key === "sport") return cat === "Sport și mișcare";
  if (key === "arta") return cat === "Artă și creativitate";
  if (key === "stem") return cat === "Educație și STEM";
  const name = norm([row.activity_title, row.provider_name].join(" "));
  const hay = norm([row.activity_title, row.provider_name, row.description].join(" "));
  const play = /\b(?:loc(?:ul|uri|urile)? (?:de )?joaca|spati(?:u|ul|i|ile) (?:de )?joaca|playgrounds?|petreceri private)\b/.test(hay);
  if (key === "interior") return isRelatedIndoorPlay(row.slug) || (play && /\b(?:interior|indoor)\b/.test(hay));
  const outdoor = /\b(?:exterior|outdoor|aer liber|in gradina|in natura)\b/.test(hay);
  return (play && outdoor) || (cat === "Natură și aventură" && /\bloc(?:ul|uri|urile)? (?:de )?joaca\b/.test(name) && /\b(?:public|parc(?:ul)?)\b/.test(name));
}
export function themedProviders(providers: CatalogProvider[], key: ThemeKey) {
  return providers.map(provider => ({ ...provider, activities: provider.activities.filter(row => matchesTheme(row, key)) }))
    .filter(provider => provider.activities.length > 0)
    .sort((a,b) => (key === "interior" ? approvedPlayRank(b.slug) - approvedPlayRank(a.slug) : 0) || a.name.localeCompare(b.name, "ro"));
}
