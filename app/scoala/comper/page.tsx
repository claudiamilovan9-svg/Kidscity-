import Link from "next/link";
import type { Metadata } from "next";
export const metadata: Metadata = {title:"COMPER – Teste de matematică și bareme | KidsCity Școală",description:"Subiecte oficiale COMPER la matematică, pe ani, etape și clase."};
const years = [["2025–2026",[["Etapa I","2025-2026-matematica-etapa-i"],["Etapa a II-a","2025-2026-matematica-etapa-ii"]]],["2024–2025",[["Etapa I","2024-2025-matematica-etapa-i"],["Etapa a II-a","2024-2025-matematica-etapa-a-ii-a"],["Etapa națională","2024-2025-matematica-etapa-nationala"]]]] as const;
const base = "https://www.concursurilecomper.ro/arhiva-subiecte/";
export default function ComperPage(){
return <main className="listing-page" style={{maxWidth:900,margin:"0 auto",padding:"16px 14px 32px",color:"#253047"}}>
<Link href="/scoala">← Înapoi la Școală</Link>
<h1>🧮 COMPER – Matematică</h1>
<p>Pregătire pentru concurs: găsește subiectele și baremele oficiale din anii anteriori. Alege anul și etapa, apoi clasa copilului pe pagina oficială COMPER.</p>
{years.map(([year,stages])=><section key={year} style={{background:"#f1edff",borderRadius:16,padding:16,margin:"14px 0"}}><h2 style={{margin:"0 0 12px"}}>{year}</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:10}}>{stages.map(([label,slug])=><a key={slug} href={base+"subiectele-editiei-"+slug+"/"} target="_blank" rel="noopener noreferrer" style={{display:"block",background:"white",borderRadius:12,padding:14,color:"#493799",textDecoration:"none"}}><strong>{label} ↗</strong><br/><small>Subiecte și bareme pe clase</small></a>)}</div></section>)}
<section style={{background:"#e7f5ec",padding:16,borderRadius:16}}><h2>Arhiva oficială</h2><p>Consultă și celelalte ediții disponibile, inclusiv la limba română.</p><a href={base} target="_blank" rel="noopener noreferrer">Deschide arhiva COMPER ↗</a></section>
<p><small>Sursa: site-ul oficial Concursurile COMPER. Documentele se deschid la sursă, fără a fi republicate de KidsCity.</small></p>
</main>;
}
