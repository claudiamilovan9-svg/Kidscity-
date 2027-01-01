import { pageSeo } from "@/lib/seo";
import Link from "next/link";
export const metadata = pageSeo("/scoala/programa");
const curriculum = [
  { title: "Învățământ primar", classes: "Pregătitoare, I, II, III, IV", url: "https://www.isj.tm.edu.ro/specializari/invatamant-primar/programe-scolare-invatamant-primar", source: "Inspectoratul Școlar Județean Timiș" },
  { title: "Învățământ gimnazial", classes: "V, VI, VII, VIII", url: "https://www.edu.ro/Ordin_ministru_3393_2017", source: "Ministerul Educației" },
  { title: "Liceu – clasa a IX-a", classes: "Programa nouă, aplicabilă din 2026–2027", url: "https://www.edu.ro/press_rel_02_2026", source: "Ministerul Educației" },
  { title: "Liceu – clasele X–XII", classes: "Alege disciplina și profilul în catalogul programelor în vigoare", url: "https://rocnee.eu/index.php/dcee-oriz/curriculum-oriz/programe-scolare-front/programe-scolare-in-vigoare", source: "Centrul Național pentru Curriculum și Evaluare" }
];

const card = {border:"1px solid #e9e3ed", borderRadius:18, background:"#fff", padding:18};
const grid = {display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))", gap:12};


export default async function SchoolDetail({searchParams}:{searchParams:Promise<{clasa?:string}>}){const raw=(await searchParams).clasa;const grade=raw==="Pregătitoare"||/^(?:[1-9]|1[0-2])$/.test(raw||"")?raw:"";const roman=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];const label=grade==="Pregătitoare"?"Clasa pregătitoare":grade?"Clasa a "+roman[Number(grade)]+"-a":"";return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}><Link className="text-link" href="/scoala">← Înapoi la Școală</Link>
    <section id="programa" style={{marginTop:28,scrollMarginTop:170}}>
      <h1 className="kc-primary">📚 Programa școlară</h1>{grade&&<p style={{background:"#f0ebfc",padding:12,borderRadius:12,fontWeight:700}}>{label} · <Link href="/scoala/programa">Toate clasele</Link></p>}
      <p>Alege ciclul de învățământ pentru a consulta documentele oficiale pe discipline. La liceu, programa depinde și de filieră, profil și specializare.</p>
      <div style={grid}>{curriculum.filter((_,i)=>!grade||i===(grade==="Pregătitoare"||Number(grade)<=4?0:Number(grade)<=8?1:Number(grade)===9?2:3)).map(item=><article key={item.title} style={card}><h3>{item.title}</h3><p>{item.classes}</p><a className="button" href={item.url} target="_blank" rel="noopener noreferrer">Vezi programele ↗</a><p><small>{item.source}</small></p></article>)}</div>
      {(!grade||grade==="9")&&<p><a href="https://edu.ro/repere_metodologice_curriculum_liceal_2026" target="_blank" rel="noopener noreferrer">Resurse suplimentare pentru noul curriculum de clasa a IX-a ↗</a></p>}
    </section>

</main>;}
