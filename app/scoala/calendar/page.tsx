import { pageSeo } from "@/lib/seo";
import Link from "next/link";
import { WINTER_PATH } from "@/lib/winter-vacation";
export const metadata = pageSeo("/scoala/calendar");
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

const card = {border:"1px solid #e9e3ed", borderRadius:18, background:"#fff", padding:18};
const grid = {display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))", gap:12};


export default function SchoolDetail(){return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}><Link className="text-link" href="/scoala">← Înapoi la Școală</Link>
    <section id="calendar-scolar" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📅 Calendar școlar 2026–2027</h2>
      <p>Județul Timiș · 36 de săptămâni de cursuri pentru majoritatea elevilor.</p>
      <div style={grid}>{terms.map(([name,date,vacation])=><article key={name} style={{...card,background:vacation?"#eaf8f1":"#fff"}}>
        <small style={{fontWeight:700,color:vacation?"#276749":"#5843a8"}}>{vacation?"VACANȚĂ":"CURSURI"}</small>
        <h3 style={{margin:"8px 0"}}>{name}</h3><p style={{margin:0}}>{date}</p>
        {name==="Vacanța de iarnă"&&<Link className="text-link" style={{display:"inline-block",marginTop:8}} href={WINTER_PATH}>Planifică vacanța cu KidsCity →</Link>}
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

</main>;}
