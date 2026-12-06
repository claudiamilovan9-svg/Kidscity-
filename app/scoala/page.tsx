import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calendar școlar, programe și manuale digitale 2026–2027 | KidsCity",
  description: "Vacanțele școlare din Timiș, modulele de cursuri, programele școlare și manualele digitale oficiale, de la pregătitoare la liceu.",
  alternates: { canonical: "https://kidscityapp.ro/scoala" }
};

const terms = [
  ["Modulul 1", "7 septembrie – 23 octombrie 2026", false],
  ["Vacanța de toamnă", "24 octombrie – 1 noiembrie 2026", true],
  ["Modulul 2", "2 noiembrie – 22 decembrie 2026", false],
  ["Vacanța de iarnă", "23 decembrie 2026 – 10 ianuarie 2027", true],
  ["Modulul 3", "11 ianuarie – 19 februarie 2027", false],
  ["Vacanța mobilă – Timiș", "22 – 28 februarie 2027", true],
  ["Modulul 4", "1 martie – 23 aprilie 2027", false],
  ["Vacanța de primăvară", "24 aprilie – 4 mai 2027", true],
  ["Modulul 5", "5 mai – 18 iunie 2027", false],
  ["Vacanța de vară", "19 iunie – 5 septembrie 2027", true]
] as const;

const curriculum = [
  { title: "Învățământ primar", classes: "Pregătitoare, I, II, III, IV", url: "https://www.isj.tm.edu.ro/specializari/invatamant-primar/programe-scolare-invatamant-primar", source: "Inspectoratul Școlar Județean Timiș" },
  { title: "Învățământ gimnazial", classes: "V, VI, VII, VIII", url: "https://www.edu.ro/Ordin_ministru_3393_2017", source: "Ministerul Educației" },
  { title: "Liceu – clasa a IX-a", classes: "Programa nouă, aplicabilă din 2026–2027", url: "https://www.edu.ro/press_rel_02_2026", source: "Ministerul Educației" },
  { title: "Liceu – clasele X–XII", classes: "Alege disciplina și profilul în catalogul programelor în vigoare", url: "https://rocnee.eu/index.php/dcee-oriz/curriculum-oriz/programe-scolare-front/programe-scolare-in-vigoare", source: "Centrul Național pentru Curriculum și Evaluare" }
];

const card = {border:"1px solid #e9e3ed", borderRadius:18, background:"#fff", padding:18};
const grid = {display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))", gap:12};

export default function SchoolPage() {
  return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}>
    <section style={{...card,background:"#f5f2ff"}}>
      <span className="eyebrow">CREȘTEM ȘI ÎNVĂȚĂM ÎMPREUNĂ</span>
      <h1>🎒 KidsCity Școală</h1>
      <p>Calendarul școlar din Timiș și resurse educaționale oficiale pentru familia ta.</p>
      <nav aria-label="Secțiuni școală" style={{display:"flex",gap:10,flexWrap:"wrap"}}>
        <a className="filter-reset" href="#calendar-scolar">📅 Calendar școlar</a>
        <a className="filter-reset" href="#programa">📚 Programa școlară</a>
        <a className="filter-reset" href="#manuale">📖 Manuale digitale</a>
      </nav>
    </section>
    <section id="calendar-scolar" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📅 Calendar școlar 2026–2027</h2>
      <p>Județul Timiș · 36 de săptămâni de cursuri pentru majoritatea elevilor.</p>
      <div style={grid}>{terms.map(([name,date,vacation])=><article key={name} style={{...card,background:vacation?"#eaf8f1":"#fff"}}>
        <small style={{fontWeight:700,color:vacation?"#276749":"#5843a8"}}>{vacation?"VACANȚĂ":"CURSURI"}</small>
        <h3 style={{margin:"8px 0"}}>{name}</h3><p style={{margin:0}}>{date}</p>
        {vacation&&name==="Vacanța mobilă – Timiș"&&<small>Weekendurile adiacente sunt 20–21 februarie.</small>}
      </article>)}</div>
      <div style={{...card,marginTop:12,background:"#fffaf4"}}>
        <h3>Alte date importante</h3>
        <ul><li>5 octombrie: Ziua Educației, fără cursuri.</li><li>Clasa a XII-a zi / a XIII-a seral și frecvență redusă: ultima zi de cursuri – 4 iunie 2027.</li><li>Clasa a VIII-a: 11 iunie 2027.</li><li>Unele clase din filiera tehnologică și învățământul profesional: 25 iunie 2027, conform excepțiilor din ordin.</li><li>Școala altfel și Săptămâna verde: câte cinci zile lucrătoare, stabilite de școală între 7 septembrie 2026 și 23 aprilie 2027, în module diferite.</li></ul>
        <p>În zilele de sărbătoare legală și cele nelucrătoare aplicabile nu se țin cursuri. Verifică programul particular al școlii copilului.</p>
        <a href="https://edu.ro/sites/default/files/2026-07/Ordin_3194_2026_structura_an_scolar_2026_2027.pdf" target="_blank" rel="noopener noreferrer">Ordinul oficial nr. 3194/2026 ↗</a>
        {" · "}<a href="https://www.isj.tm.edu.ro/public/data_files/specializari/fisier-8018.pdf" target="_blank" rel="noopener noreferrer">Calendarul ISJ Timiș (PDF) ↗</a>
      </div>
    </section>
    <section id="programa" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📚 Programa școlară</h2>
      <p>Alege ciclul de învățământ pentru a consulta documentele oficiale pe discipline. La liceu, programa depinde și de filieră, profil și specializare.</p>
      <div style={grid}>{curriculum.map(item=><article key={item.title} style={card}><h3>{item.title}</h3><p>{item.classes}</p><a className="button" href={item.url} target="_blank" rel="noopener noreferrer">Vezi programele ↗</a><p><small>{item.source}</small></p></article>)}</div>
      <p><a href="https://edu.ro/repere_metodologice_curriculum_liceal_2026" target="_blank" rel="noopener noreferrer">Resurse suplimentare pentru noul curriculum de clasa a IX-a ↗</a></p>
    </section>
    <section id="manuale" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📖 Manuale digitale gratuite</h2>
      <div style={{...card,background:"#f5f2ff"}}><p>Accesează portalul oficial și selectează clasa, limba de predare, disciplina și manualul recomandat de profesor. Disponibilitatea depinde de clasă și materie.</p>
        <a className="button" href="https://www.manuale.edu.ro/" target="_blank" rel="noopener noreferrer">Deschide portalul manualelor digitale ↗</a>
        <p><a href="https://edu.ro/manuale-scolare" target="_blank" rel="noopener noreferrer">Informații oficiale și cataloage de manuale ↗</a></p>
        <small>KidsCity nu găzduiește copiile manualelor; te trimite către resursele autorizate. Dacă portalul nu se încarcă, încearcă din pagina Ministerului.</small>
      </div>
    </section>
    <section style={{...card,marginTop:28}}><h2>Mai multe resurse pentru școală</h2><div style={grid}><Link className="button" href="/scoala/fise">✏️ Fișe educaționale gratuite</Link><Link className="button" href="/ghid-familie#concursuri">🏆 Concursuri și olimpiade</Link><Link className="button" href="/ghid-familie#tabere">🏕️ Tabere în vacanțe</Link><Link className="button" href="/ghid-familie#specialisti">🧩 Specialiști pentru copii</Link></div></section>
    <section style={{...card,marginTop:28,background:"#eaf8f1"}}><h2>Idei pentru timpul liber</h2><p>Planifică activitățile copilului în vacanță și după școală.</p><Link className="button" href="/evenimente">Explorează calendarul KidsCity</Link>{" "}<Link className="text-link" href="/activitati">Caută cursuri și activități →</Link></section>
  </main>;
}
