export const normalizeCatalog = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const technology = /\b(robotic\w*|robot\w*|programar\w*|coding|informatica|it|stem|steam|tehnologi\w*|scratch|arduino)\b/;
const filler = /\b(gasesti|gasim|gasesc|gaseste|gasi|gasit|recomanzi|recomanda|recomandari|aratami|arata|spune|zici|stii|ai|aveti|aveți|exista|caut|vreau|as|dori|putea|poti|poate|te|rog|ce|care|unde|cum|sunt|este|sa|mi|imi|ne|si|sau|de|la|in|cu|pentru|din|cursuri|curs|activitati|activitate|copii|copil|copilul|fetita|baietel|meu|mea|optiuni|bune|buni|mai)\b/g;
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
