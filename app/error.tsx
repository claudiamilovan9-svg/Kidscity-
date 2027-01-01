"use client";
import Link from "next/link";
export default function PageError({reset}:{reset:()=>void}){
 return <main className="kc-recover"><h1>Pagina nu s-a putut încărca</h1>
 <p role="alert">Încearcă din nou. Dacă problema persistă, poți reveni la pagina principală sau ne poți scrie.</p>
 <nav aria-label="Opțiuni"><button type="button" onClick={reset}>Încearcă din nou</button><Link href="/">Acasă</Link><a href="mailto:contact@kidscityapp.ro">Contact</a></nav></main>
}