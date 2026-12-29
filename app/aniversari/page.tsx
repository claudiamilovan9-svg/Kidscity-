import { pageSeo } from "@/lib/seo";
import ActivityDirectory from "@/components/activity-directory";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageSeo("/aniversari");

import { partyDirectory as sections } from "@/lib/party-directory";

const normalize=(value:string)=>value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const area=(name:string,place?:string)=>place || (name.includes("Sânandrei")?"Sânandrei":"Timișoara / împrejurimi");
export default async function BirthdayPage({searchParams}:{searchParams:Promise<{q?:string;cat?:string}>}){
  const params=await searchParams;
  const query=typeof params.q==="string"?params.q.trim().slice(0,80):"";
  const category=sections.find(s=>s.id===params.cat)?.id??"";
  const words=normalize(query).split(/\s+/);
  const matches=sections.filter(s=>!category||category===s.id).map(s=>({...s,providers:s.providers.filter(([name,desc,,place])=>{
    const haystack=normalize([s.title,s.note,name,desc,area(name,place),s.id==="torturi"?"cofetarie candy bar":""].join(" "));
    return words.every(w=>haystack.includes(w));
  })})).filter(s=>s.providers.length);
  const href=(cat:string)=>"/aniversari?"+new URLSearchParams({...(cat?{cat}:{}),...(query?{q:query}:{})}).toString()+"#alegere";
  return <main className="listing-page"><section style={{maxWidth:1120,margin:"16px auto",padding:"0 16px"}}>
    <div style={{position:"relative",aspectRatio:"3 / 1",overflow:"hidden",borderRadius:22}}><Image src="/images/aniversari.webp" alt="" fill sizes="(max-width: 1120px) 100vw, 1120px" style={{objectFit:"cover"}}/></div>
    <h1>🎂 Aniversări și petreceri</h1><p>Alege categoria și descoperă furnizori din Timișoara și împrejurimi.</p>
    <Link href="/aniversari/planificator" className="party-cta"><span aria-hidden="true">🎂</span><div><strong>Organizează aniversarea</strong><small>Calculează costul pentru grup, alege furnizorii și pregătește invitația.</small></div><b aria-hidden="true">→</b></Link>
    <style>{`
    .birthday-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
    .birthday-tools a,.birthday-tools button{display:inline-flex;align-items:center;min-height:44px;padding:10px 13px;border:0;border-radius:14px;background:#eeeaff;color:#442f87;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}
    .birthday-tools a[aria-current],.birthday-tools button{background:#53349b;color:white}
    .birthday-tools input{flex:1;min-width:0;width:100%;padding:10px;border:1px solid #aaa1c7;border-radius:12px;font-size:16px}
    `}</style>
    <div className="birthday-tools"><Link href="/aniversari/planificator#buget">💰 Compară pachete și costuri</Link><Link href="/aniversari/planificator#invitatie">💌 Creează invitația</Link></div>
    <h2 id="alegere" style={{scrollMarginTop:190}}>Ce cauți pentru petrecere?</h2>
    <form key={query} className="birthday-tools" action="/aniversari#alegere" method="get" role="search">
      {category&&<input type="hidden" name="cat" value={category}/>}
      <input type="search" aria-label="Nume, serviciu sau localitate" placeholder="Tort, mascote, Dumbrăvița…" name="q" maxLength={80} defaultValue={query}/>
      <button type="submit">Caută</button>
    </form>
    <nav className="birthday-tools" aria-label="Categorii aniversări">
      <Link href={href("")} aria-current={!category?"page":undefined}>Toate</Link>
      {sections.map(s=><Link key={s.id} href={href(s.id)} aria-current={category===s.id?"page":undefined}>{s.icon} {s.title}</Link>)}
    </nav>
    <p role="status">{matches.length?matches.reduce((n,s)=>n+s.providers.length,0)+" rezultate":"Nu am găsit furnizori pentru această selecție."} {(query||category)&&<Link href="/aniversari#alegere">Șterge filtrele</Link>}</p>
        {matches.map(s=><section id={s.id} key={s.id} style={{scrollMarginTop:190,marginTop:24}}><h2>{s.icon} {s.title}</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,240px),1fr))",gap:10}}>{s.providers.map(([name,description,url,locality])=><article key={name} style={{border:"1px solid #e5dcef",borderRadius:16,padding:16,background:"#fff"}}><h3 style={{marginTop:0}}>{name}</h3><p>📍 {area(name,locality)}</p><p>{description}</p><a href={url} target="_blank" rel="noopener noreferrer" style={{color:"#6547c1",fontWeight:700}}>Detalii la furnizor →</a></article>)}</div>{!category&&!query&&s.id==="locatii"&&<p><a href="#catalog-aniversari">Caută și în catalogul KidsCity ↓</a></p>}</section>)}
    <p>Informații din paginile furnizorilor și surse publice; confirmă disponibilitatea și tariful direct cu organizatorul.</p><p><a href="mailto:contact@kidscityapp.ro?subject=Furnizor%20aniversari%20KidsCity">Propune un furnizor pentru aniversări →</a></p>
    </section>{!category&&!query&&<section id="catalog-aniversari" style={{scrollMarginTop:190}}><ActivityDirectory partyOnly/></section>}</main>;
}
