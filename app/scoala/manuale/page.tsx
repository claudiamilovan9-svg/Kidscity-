import { pageSeo } from "@/lib/seo";
import Link from "next/link";
export const metadata = pageSeo("/scoala/manuale");
const card = {border:"1px solid #e9e3ed", borderRadius:18, background:"#fff", padding:18};



export default async function SchoolDetail({searchParams}:{searchParams:Promise<{clasa?:string}>}){const raw=(await searchParams).clasa;const grade=raw==="Pregătitoare"||/^(?:[1-9]|1[0-2])$/.test(raw||"")?raw:"";const roman=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"];const label=grade==="Pregătitoare"?"Clasa pregătitoare":grade?"Clasa a "+roman[Number(grade)]+"-a":"";return <main className="listing-page" style={{maxWidth:1120,margin:"0 auto",padding:"24px 16px",color:"#253047"}}><Link className="text-link" href="/scoala">← Înapoi la Școală</Link>
    <section id="manuale" style={{marginTop:28,scrollMarginTop:170}}>
      <h2>📖 Manuale digitale gratuite</h2>{grade&&<p style={{background:"#f0ebfc",padding:12,borderRadius:12,fontWeight:700}}>{label} · <Link href="/scoala/manuale">Toate clasele</Link></p>}
      <div style={{...card,background:"#f5f2ff"}}><p>{grade?"În portalul oficial selectează "+label.toLowerCase()+", limba de predare, disciplina și manualul recomandat de profesor.":"Accesează portalul oficial și selectează clasa, limba de predare, disciplina și manualul recomandat de profesor."} Disponibilitatea depinde de clasă și materie.</p>
        <a className="button" href="https://www.manuale.edu.ro/" target="_blank" rel="noopener noreferrer">Deschide portalul manualelor digitale ↗</a>
        <p><a href="https://edu.ro/manuale-scolare" target="_blank" rel="noopener noreferrer">Informații oficiale și cataloage de manuale ↗</a></p>
        <small>KidsCity nu găzduiește copiile manualelor; te trimite către resursele autorizate. Dacă portalul nu se încarcă, încearcă din pagina Ministerului.</small>
      </div>
    </section>

</main>;}
