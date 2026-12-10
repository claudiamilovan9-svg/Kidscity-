import Link from "next/link";
export const metadata = { alternates: { canonical: "/scoala/programa" },title:"Programa școlară | KidsCity"};
const curriculum = [
  { title: "Învățământ primar", classes: "Pregătitoare, I, II, III, IV", url: "https://www.isj.tm.edu.ro/specializari/invatamant-primar/programe-scolare-invatamant-primar", source: "Inspectoratul Școlar Județean Timiș" },
  { title: "Învățământ gimnazial", classes: "V, VI, VII, VIII", url: "https://www.edu.ro/Ordin_ministru_3393_2017", source: "Ministerul Educației" },
  { title: "Liceu – clasa a IX-a", classes: "Programa nouă, aplicabilă din 2026–2027", url: "https://www.edu.ro/press_rel_02_2026", source: "Ministerul Educației" },
  { title: "Liceu – clasele X–XII", classes: "Alege disciplina și profilul în catalogul programelor în vigoare", url: "https://rocnee.eu/index.php/dcee-oriz/curriculum-oriz/programe-scolare-front/programe-scolare-in-vigoare", source: "Centrul Național pentru Curriculum și Evaluare" }
];

const card = {border:"1px solid #e9e3ed", borderRadius:18, background:"#fff", padding:18};
const grid = {display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))", gap:12};


export default function SchoolDetail(){return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}><Link className="text-link" href="/scoala">← Înapoi la Școală</Link>
    <section id="programa" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📚 Programa școlară</h2>
      <p>Alege ciclul de învățământ pentru a consulta documentele oficiale pe discipline. La liceu, programa depinde și de filieră, profil și specializare.</p>
      <div style={grid}>{curriculum.map(item=><article key={item.title} style={card}><h3>{item.title}</h3><p>{item.classes}</p><a className="button" href={item.url} target="_blank" rel="noopener noreferrer">Vezi programele ↗</a><p><small>{item.source}</small></p></article>)}</div>
      <p><a href="https://edu.ro/repere_metodologice_curriculum_liceal_2026" target="_blank" rel="noopener noreferrer">Resurse suplimentare pentru noul curriculum de clasa a IX-a ↗</a></p>
    </section>

</main>;}
