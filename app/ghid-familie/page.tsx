import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ghidul familiei: tabere, activități și resurse pentru copii | KidsCity",
  description: "Idei pentru vacanțe și zile ploioase, specialiști, restaurante pentru familii, concursuri și fișe de lucru gratuite în KidsCity.",
  alternates: { canonical: "https://kidscityapp.ro/ghid-familie" }
};

const sections = [
  {id:"tabere",emoji:"🏕️",title:"Tabere și activități în vacanțe",description:"Planifică din timp vacanțele copiilor.",items:[
    {title:"Tabere Aventuryo – Muntele Mic",info:"Schi de o zi în sezonul 2026–2027, cu posibilitate de plecare din Timișoara. Confirmă datele, costul și locurile la organizator.",url:"https://aventuryo.ro/tabere/tabara-1-zi-schi-copii-adolescenti-muntele-mic/"},
    {title:"FasTracKids Timișoara – tabere urbane",info:"Program educațional de vară; ediția 2027 și înscrierile trebuie confirmate.",url:"https://fastrackids.ro/timisoara/summer-camps/"},
    {title:"Patinoar Iulius Town",info:"Activitate de vacanță până la 10 ianuarie 2027; tarife și orar la organizator.",url:"https://iuliustown.ro/ro/evenimente/tu-dai-magie-craciunului-sarbatoreste-l-pe-patine-la-iulius-town-timisoara"}],links:[["/scoala#calendar-scolar","Calendarul vacanțelor"],["/activitati?q=tabara","Caută tabere în catalog"],["/evenimente","Evenimente în vacanță"]]},
  {id:"ploaie",emoji:"🌧️",title:"Ce facem când plouă?",description:"Idei de activități la interior, indiferent de prognoză.",items:[
    {title:"MINA Timișoara",info:"Experiențe imersive și spectacole pentru familie; consultă programul actual.",url:"https://minamuseum.com/timisoara/program/"},
    {title:"Muzeul Național al Banatului",info:"Expoziții la Bastionul Theresia. Consultă orarul și condițiile de acces.",url:"https://mnab.ro/visit-us/"}],links:[["/cinema-pentru-copii","Cinema"],["/locuri-de-joaca?q=interior","Locuri de joacă la interior"],["/activitati?category=arta-creativitate","Ateliere de artă"]]},
  {id:"specialisti",emoji:"🧩",title:"Specialiști pentru copii",description:"Punct de plecare pentru sprijin educațional și dezvoltare.",items:[
    {title:"CJRAE Timiș",info:"Consiliere psihopedagogică, orientare școlară și servicii logopedice. Contactează centrul pentru condiții și disponibilitate.",url:"https://cjraetm.ro/servicii/cjrae"},
    {title:"Centrul Logopedic Interșcolar",info:"Informații despre cabinetele logopedice din județ, prin CJRAE.",url:"https://cjraetm.ro/prezentare"}],links:[["/activitati?q=logoped","Caută logoped în catalog"],["/activitati?q=psiholog","Caută psiholog în catalog"]]},
  {id:"locuri",emoji:"☕",title:"Locuri prietenoase cu familiile",description:"Restaurante și spații unde poți ieși împreună cu cei mici.",items:[
    {title:"Casa Bunicii Garden – Timișoara",info:"Locuri de joacă interior și exterior, scăunele și facilități pentru schimbarea scutecelor.",url:"https://www.casa-bunicii.ro/restaurant-loc-joaca-timisoara"},
    {title:"Restaurant Senator – Timișoara",info:"Loc de joacă în grădină; verifică disponibilitatea în funcție de anotimp.",url:"https://complexsenator.ro/ro/loc-de-joaca-pentru-copii"},
    {title:"DAF Kids – Giroc",info:"Loc de joacă în cadrul complexului Daf Junior, care include restaurant și terase.",url:"https://dafkids.ro/despre-noi/"}],links:[["/locuri-de-joaca","Mai multe locuri de joacă"],["/harta","Harta KidsCity"]]},
  {id:"concursuri",emoji:"🏆",title:"Concursuri și olimpiade",description:"Surse oficiale pentru competiții, regulamente și calendare. Verifică anul școlar și etapa înainte de înscriere.",items:[
    {title:"Olimpiade școlare – ISJ Timiș",info:"Anunțuri județene și informații despre desfășurarea olimpiadelor.",url:"https://www.isj.tm.edu.ro/olimpiade-scolare"},
    {title:"Concursuri școlare – ISJ Timiș",info:"Anunțuri privind concursurile din județ.",url:"https://www.isj.tm.edu.ro/concursuri-scolare"},
    {title:"Regulamente naționale 2026–2027",info:"Regulamentele sunt actualizate periodic de Ministerul Educației.",url:"https://edu.ro/regulamente_olimpiade_concursuri_scolare_in_vigoare"},
    {title:"Calendare și liste naționale",info:"Consultă ediția aplicabilă; calendarul 2026–2027 se publică pe măsură ce este aprobat.",url:"https://edu.ro/olimpiade-si-concursuri"}],links:[["/scoala","KidsCity Școală"]]}
];

const card={border:"1px solid #e9e3ed",borderRadius:18,background:"#fff",padding:18};
const grid={display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:12};

export default function FamilyGuide(){
  return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}>
    <section style={{...card,background:"#f5f2ff"}}><span className="eyebrow">IDEI PRACTICE PENTRU PĂRINȚI</span><h1>🌈 Ghidul familiei KidsCity</h1><p>Vacanțe, ieșiri în familie și resurse pentru învățare, într-un singur loc.</p><nav aria-label="Secțiunile ghidului" style={{display:"flex",flexWrap:"wrap",gap:8}}>{sections.map(s=><a key={s.id} className="filter-reset" href={"#"+s.id}>{s.emoji} {s.title}</a>)}<a className="filter-reset" href="#fise">✏️ Fișe educaționale</a></nav></section>
    {sections.map(s=><section key={s.id} id={s.id} style={{marginTop:28,scrollMarginTop:170}}><h2>{s.emoji} {s.title}</h2><p>{s.description}</p><div style={grid}>{s.items.map(item=><article key={item.title} style={card}><h3>{item.title}</h3><p>{item.info}</p><a href={item.url} target="_blank" rel="noopener noreferrer" className="text-link">Sursa oficială și detalii ↗</a></article>)}</div><div style={{display:"flex",flexWrap:"wrap",gap:10,marginTop:12}}>{s.links.map(([href,label])=><Link key={href} className="filter-reset" href={href}>{label} →</Link>)}</div></section>)}
    <section id="fise" style={{marginTop:28,scrollMarginTop:170}}><h2>✏️ Fișe educaționale gratuite</h2><p>Exerciții originale KidsCity, cu răspunsuri pentru verificare. Nu sunt teste oficiale.</p><Link className="button" href="/scoala/fise">Deschide fișele de lucru →</Link><p><Link href="/scoala#manuale">Manuale digitale</Link>{" · "}<Link href="/scoala#programa">Programa școlară</Link></p></section>
    <aside style={{...card,marginTop:28,background:"#fffaf4"}}><h3>Ajută-ne să completăm ghidul</h3><p>Confirmă orarul, tarifele și condițiile direct la organizator. Listările nu reprezintă recomandări medicale sau garanții de disponibilitate.</p><a href="mailto:contact@kidscityapp.ro?subject=Propunere%20Ghidul%20familiei">Propune un loc sau o activitate →</a></aside>
  </main>;
}
