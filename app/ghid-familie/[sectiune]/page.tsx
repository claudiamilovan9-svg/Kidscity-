import Link from "next/link";
import type { Metadata } from "next";
import { pageSeo, PUBLIC_SITEMAP_PATHS } from "@/lib/seo";
const sections = [
  {id:"tabere",emoji:"🏕️",title:"Tabere și activități în vacanțe",description:"Planifică din timp vacanțele copiilor.",items:[
    {title:"Tabere Aventuryo – Muntele Mic",info:"Schi de o zi în sezonul 2026–2027, cu posibilitate de plecare din Timișoara. Confirmă datele, costul și locurile la organizator.",url:"https://aventuryo.ro/tabere/tabara-1-zi-schi-copii-adolescenti-muntele-mic/"},
    {title:"FasTracKids Timișoara – tabere urbane",info:"Program educațional de vară; ediția 2027 și înscrierile trebuie confirmate.",url:"https://fastrackids.ro/timisoara/summer-camps/"},
    {title:"Patinoar Iulius Town",info:"Activitate de vacanță până la 10 ianuarie 2027; tarife și orar la organizator.",url:"https://iuliustown.ro/ro/evenimente/tu-dai-magie-craciunului-sarbatoreste-l-pe-patine-la-iulius-town-timisoara"}],links:[["/scoala#calendar-scolar","Calendarul vacanțelor"],["/activitati?q=tabara","Caută tabere în catalog"],["/evenimente","Evenimente în vacanță"]]},
  {id:"ploaie",emoji:"🌧️",title:"Ce facem când plouă?",description:"Idei de activități la interior, indiferent de prognoză.",items:[
    {title:"MIC – Muzeul Interactiv al Copiilor",info:"Instalații interactive și zone adaptate vârstelor, inclusiv explorare senzorială. Verifică programul și rezervarea.",url:"https://mic-tm.ro/faq/"},
    {title:"Muzeul Național de Artă Timișoara",info:"Expoziții de artă; verifică regulile de acces pentru familii și programul.",url:"https://mnart.museum/reguli-de-vizitare/"},
    {title:"MINA Timișoara",info:"Experiențe imersive și spectacole pentru familie; consultă programul actual.",url:"https://minamuseum.com/timisoara/program/"},
    {title:"Muzeul Național al Banatului",info:"Expoziții la Bastionul Theresia. Consultă orarul și condițiile de acces.",url:"https://mnab.ro/visit-us/"}],links:[["/cinema-pentru-copii","Cinema"],["/locuri-de-joaca?q=interior","Locuri de joacă la interior"],["/activitati?category=arta-creativitate","Ateliere de artă"]]},
  {id:"specialisti",emoji:"🧩",title:"Specialiști pentru copii",description:"Punct de plecare pentru sprijin educațional și dezvoltare.",items:[
    {title:"CJRAE Timiș",info:"Consiliere psihopedagogică, orientare școlară și servicii logopedice. Contactează centrul pentru condiții și disponibilitate.",url:"https://cjraetm.ro/servicii/cjrae"},
    {title:"Centrul Logopedic Interșcolar",info:"Informații despre cabinetele logopedice din județ, prin CJRAE.",url:"https://cjraetm.ro/prezentare"}],links:[["/sanatate/medici?specialitate=Logopedie","Caută logoped"],["/sanatate/medici","Directorul de specialiști"]]},
  {id:"locuri",emoji:"☕",title:"Locuri prietenoase cu familiile",description:"Restaurante și spații unde poți ieși împreună cu cei mici.",items:[
    {title:"Casa Bunicii Garden – Timișoara",info:"Locuri de joacă interior și exterior, scăunele și facilități pentru schimbarea scutecelor.",url:"https://www.casa-bunicii.ro/restaurant-loc-joaca-timisoara"},
    {title:"Restaurant Senator – Timișoara",info:"Loc de joacă în grădină; verifică disponibilitatea în funcție de anotimp.",url:"https://complexsenator.ro/ro/loc-de-joaca-pentru-copii"},
    {title:"DAF Kids – Giroc",info:"Loc de joacă în cadrul complexului Daf Junior, care include restaurant și terase.",url:"https://dafkids.ro/despre-noi/"}],links:[["/locuri-de-joaca","Mai multe locuri de joacă"],["/harta","Harta KidsCity"]]},
  {id:"concursuri",emoji:"🏆",title:"Concursuri și olimpiade",description:"Surse oficiale pentru competiții, regulamente și calendare. Verifică anul școlar și etapa înainte de înscriere.",items:[
    {title:"Olimpiade școlare – ISJ Timiș",info:"Anunțuri județene și informații despre desfășurarea olimpiadelor.",url:"https://www.isj.tm.edu.ro/olimpiade-scolare"},
    {title:"Concursuri școlare – ISJ Timiș",info:"Anunțuri privind concursurile din județ.",url:"https://www.isj.tm.edu.ro/concursuri-scolare"},
    {title:"Regulamente naționale 2026–2027",info:"Regulamentele sunt actualizate periodic de Ministerul Educației.",url:"https://edu.ro/regulamente_olimpiade_concursuri_scolare_in_vigoare"},
    {title:"Calendare și liste naționale",info:"Consultă ediția aplicabilă; calendarul 2026–2027 se publică pe măsură ce este aprobat.",url:"https://edu.ro/olimpiade-si-concursuri"}],links:[["/scoala/comper","Teste COMPER"],["/scoala/gazeta-matematica","Gazeta Matematică"],["/scoala","KidsCity Școală"]]}
];

const card={border:"1px solid #e9e3ed",borderRadius:18,background:"#fff",padding:18};
const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:12};


export async function generateMetadata({params}: {params: Promise<{sectiune: string}>}): Promise<Metadata> {
  const {sectiune} = await params;
  const section = sections.find(item => item.id === sectiune);
  if (!section) return { title: "Secțiunea nu există | KidsCity", robots: { index: false, follow: true } };
  const path = `/ghid-familie/${section.id}`;
  const publicPath = PUBLIC_SITEMAP_PATHS.find(item => item === path);
  return publicPath ? pageSeo(publicPath) : { title: section.title, description: section.description, robots: { index: false, follow: true } };
}
export default async function GuideSection({params}:{params:Promise<{sectiune:string}>}){
 const {sectiune}=await params;
 const s=sections.find(item=>item.id===sectiune);
 if(!s)return <main className="listing-page"><Link href="/ghid-familie">← Înapoi la Ghidul familiei</Link><p>Secțiunea nu există.</p></main>;
 return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}><Link className="text-link" href="/ghid-familie">← Înapoi la Ghidul familiei</Link>{" · "}<Link className="text-link" href="/scoala">Școală</Link><h1>{s.emoji} {s.title}</h1><p>{s.description}</p><div style={grid}>{s.items.map(item=><article key={item.title} style={card}><h3>{item.title}</h3><p>{item.info}</p><a href={item.url} target="_blank" rel="noopener noreferrer" className="text-link">Sursa oficială și detalii ↗</a></article>)}</div><div style={{display:"flex",flexWrap:"wrap",gap:10,marginTop:12}}>{s.links.map(([href,label])=><Link key={href} className="filter-reset" href={href==="/scoala#calendar-scolar"?"/scoala/calendar":href}>{label} →</Link>)}</div><p>Confirmă orarul, tarifele și condițiile direct la organizator.</p></main>;
}
