import Link from "next/link";
export default function NotFound(){
 return <main className="kc-recover">
 <span className="eyebrow">KidsCity · 404</span>
 <h1>Nu am găsit pagina</h1>
 <p>Este posibil ca linkul să fie vechi. Caută activitatea în Busola KidsCity sau vezi ce se întâmplă în oraș.</p>
 <nav aria-label="Continuă explorarea"><Link href="/#busola-title">Caută în Busolă</Link><Link href="/evenimente">Evenimente</Link><Link href="/">Acasă</Link></nav>
 </main>
}