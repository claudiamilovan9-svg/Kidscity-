export const normalizeCatalog = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const technology = /\b(robotic\w*|robot\w*|programar\w*|coding|informatica|it|stem|steam|tehnologi\w*|scratch|arduino)\b/;
const filler = /\b(fac|faci|face|facem|faceti|facut|desfasoara|desfasuram|merg|mergi|mergem|merge|ies|iesim|iesi|petrecem|petrec|optiune|idei|idee|disponibile|disponibil|oras|gasesti|gasim|gasesc|gaseste|gasi|gasit|recomanzi|recomanda|recomandari|aratami|arata|spune|zici|stii|ai|aveti|aveți|exista|caut|vreau|as|dori|putea|pot|putem|poti|poate|te|rog|ce|care|unde|cum|cand|candva|sunt|este|sa|mi|imi|ne|si|sau|de|la|in|cu|pentru|din|cursuri|curs|activitati|activitate|copii|copiii|copil|copilul|fetita|baietel|meu|mea|familie|ani|an|optiuni|bune|buni|mai)\b/g;
export function cleanCatalogTerm(question: string) {
 return normalizeCatalog(question).replace(/[^\p{L}\p{N}\s]/gu," ").replace(filler," ").replace(/\s+/g," ").trim();
}
export function catalogMatches(text:string, query:string) {
 const hay=normalizeCatalog(text);
 const term=cleanCatalogTerm(query);
 const words=term.split(/\s+/).filter(Boolean);
 const tech=words.filter(w=>technology.test(w));
 const other=words.filter(w=>!technology.test(w));
 return (!tech.length||technology.test(hay)||/\b(logiscool|roboschool|kidgineers|brainery|young engineers|it labs)\b/.test(hay)) && other.every(w=>hay.includes(w));
}

// A calendar key should be independent of the browser's date-format conventions.
export function bucharestDayKey(date: Date) {
 const parts = new Intl.DateTimeFormat("en-CA", {timeZone:"Europe/Bucharest",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);
 const get = (part: string) => parts.find(p => p.type === part)?.value ?? "";
 return get("year")+"-"+get("month")+"-"+get("day");
}
export function validDayKey(value: string | null): value is string {
 if(!value || !/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const d=new Date(value+"T12:00:00Z");
 return Number.isFinite(d.getTime()) && d.toISOString().slice(0,10)===value;
}
export function eventDetailHref(id: string, date: string, cinema: boolean) {
 return (cinema?"/cinema-pentru-copii":"/evenimente")+"?"+new URLSearchParams({date,event:id}).toString()+"#"+encodeURIComponent("event-"+id);
}

export const freeCatalogLabel = (label: string) => /^(gratuit[ae]?|intrare libera|acces liber|0\s*(lei|ron))\s*[.!]?$/.test(normalizeCatalog(label).trim());
export function eventAgeMatch(label: string, age: number): "yes" | "no" | "unknown" {
 const text=normalizeCatalog(label).trim();
 if(/famil|toate varstele|orice varsta|^ag$/.test(text))return "yes";
 if(/liceeni/.test(text))return age>=14?"yes":"no";
 const range=text.match(/\b(\d+)\s*[-–—]\s*(\d+)\s*(ani|luni)\b/);
 if(range){const n=range[3]==="luni"?age*12:age;return n>=Number(range[1])&&n<=Number(range[2])?"yes":"no";}
 const min=text.match(/\b(\d+)\s*\+\s*(ani|luni)?/);
 if(min)return (min[2]==="luni"?age*12:age)>=Number(min[1])?"yes":"no";
 const max=text.match(/\bsub\s+(\d+)\s*(ani|luni)\b/);
 if(max)return (max[2]==="luni"?age*12:age)<Number(max[1])?"yes":"no";
 return "unknown";
}
export function eventWithinBudget(label: string, budget: number) {
 if(freeCatalogLabel(label))return true;
 const price=normalizeCatalog(label).trim().match(/^(\d+(?:[.,]\d+)?)\s*(lei|ron)$/);
 return !!price&&Number(price[1].replace(",","."))<=budget;
}


// Catalog ranges 0–216 months with no more precise age are an unknown, not a match
// for every child. Unknowns can be displayed separately from confirmed matches.
export type CatalogFit = "yes" | "no" | "unknown";
export function catalogAgeFit(min: number | null, max: number | null, requestedMin: number, requestedMax: number): CatalogFit {
  if (min == null || max == null || !Number.isFinite(min) || !Number.isFinite(max) || (min === 0 && max === 216)) return "unknown";
  return min <= requestedMax && max >= requestedMin ? "yes" : "no";
}
export function catalogBudgetFit(min: number | null, max: number | null, label: string, budget: number): CatalogFit {
  if ((min === 0 && max === 0) || freeCatalogLabel(label)) return "yes";
  if (min != null && Number(min) > budget) return "no";
  if (max == null || !Number.isFinite(Number(max))) return "unknown";
  return Number(max) <= budget ? "yes" : "no";
}
