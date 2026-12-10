import Link from "next/link";
export const metadata = { alternates: { canonical: "/scoala/manuale" },title:"Manuale digitale | KidsCity"};
const card = {border:"1px solid #e9e3ed", borderRadius:18, background:"#fff", padding:18};
const grid = {display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))", gap:12};


export default function SchoolDetail(){return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}><Link className="text-link" href="/scoala">← Înapoi la Școală</Link>
    <section id="manuale" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📖 Manuale digitale gratuite</h2>
      <div style={{...card,background:"#f5f2ff"}}><p>Accesează portalul oficial și selectează clasa, limba de predare, disciplina și manualul recomandat de profesor. Disponibilitatea depinde de clasă și materie.</p>
        <a className="button" href="https://www.manuale.edu.ro/" target="_blank" rel="noopener noreferrer">Deschide portalul manualelor digitale ↗</a>
        <p><a href="https://edu.ro/manuale-scolare" target="_blank" rel="noopener noreferrer">Informații oficiale și cataloage de manuale ↗</a></p>
        <small>KidsCity nu găzduiește copiile manualelor; te trimite către resursele autorizate. Dacă portalul nu se încarcă, încearcă din pagina Ministerului.</small>
      </div>
    </section>

</main>;}
