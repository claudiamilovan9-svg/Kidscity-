import Link from "next/link";
import { pageSeo } from "@/lib/seo";
export const metadata=pageSeo("/restaurante");

const venues=[
  {name:"Casa Bunicii Garden",tags:["Joacă la interior","Joacă afară","Scaun de masă","Meniu pentru copii","Schimbat scutece"],tip:"Cere o masă aproape de intrarea în zona de joacă. Întreabă ce include meniul pentru copii și în ce condiții se oferă.",url:"https://www.casa-bunicii.ro/restaurant-loc-joaca-timisoara"},
  {name:"Restaurant Senator",tags:["Joacă afară","Terasă"],tip:"Locul de joacă este în grădină. Verifică dacă grădina este deschisă în ziua vizitei și dacă poți rezerva o masă lângă ea.",url:"https://www.complexsenator.ro/ro/loc-de-joaca-pentru-copii"},
  {name:"Old House",tags:["Terasă","Loc de joacă"],tip:"Restaurantul menționează locul de joacă în oferta pentru evenimente. Întreabă dacă se poate folosi și la o masă obișnuită.",url:"https://oldhousetimisoara.ro/evenimente/"}
];
const tags=Array.from(new Set(venues.flatMap(v=>v.tags)));
export default async function Restaurants({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const params=await searchParams;
  const tag=tags.find(t=>t===params.facilitate);
  const list=venues.filter(v=>!tag||v.tags.includes(tag));
  return <main className="kc-meal">
    <Link href="/ghid-familie">← Ghidul familiei</Link>
    <header><small>TIMIȘOARA · IEȘIRI ÎN FAMILIE</small>
      <h1>La masă cu copiii</h1>
      <p>Alege ce contează pentru familia ta. Afișăm facilitățile descrise de restaurante. Dacă lipsește o facilitate din listă, întreabă direct la rezervare.</p>
    </header>
    <nav aria-label="Filtrează după facilitate">
      <Link aria-current={!tag?"page":undefined} href="/restaurante">Toate</Link>
      {tags.map(t=><Link key={t} aria-current={tag===t?"page":undefined} href={{pathname:"/restaurante",query:{facilitate:t}}}>{t}</Link>)}
    </nav>
    <h2>{list.length===1?"Un restaurant":list.length+" restaurante"}</h2>
    <div>{list.map(v=><article key={v.name}>
      <h3>{v.name}</h3>
      <ul>{v.tags.map(t=><li key={t}>{t}</li>)}</ul>
      <p>{v.tip}</p>
      <a href={v.url} target="_blank" rel="noopener noreferrer">Detalii la restaurant ↗</a>
      <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(v.name+" Timișoara România")} target="_blank" rel="noopener noreferrer">Vezi pe hartă ↗</a>
    </article>)}</div>
    <footer><Link href="/weekend?km=100#rezultate">Excursii de până la 100 km din Timișoara →</Link></footer>
    <style>{`
      .kc-meal{max-width:1100px;margin:auto;padding:22px 16px 90px;color:#243452;line-height:1.55}
      .kc-meal header{background:#fff0d9;padding:clamp(20px,4vw,40px);margin:18px 0;border-radius:26px}
      .kc-meal h1{font-size:clamp(30px,5vw,50px);margin:6px 0;line-height:1.14}
      .kc-meal header p{max-width:68ch;margin-bottom:0}
      .kc-meal a{display:inline-block;color:#483681;font-weight:700;padding:10px 0;text-decoration:underline;text-underline-offset:3px}
      .kc-meal nav,.kc-meal ul{display:flex;flex-wrap:wrap;gap:7px;list-style:none;padding:0}
      .kc-meal nav a{padding:10px 15px;border-radius:24px;background:#efedff;text-decoration:none}
      .kc-meal nav a[aria-current]{background:#473686;color:white}
      .kc-meal>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:16px}
      .kc-meal article{display:flex;flex-direction:column;align-items:flex-start;background:white;border:1px solid #dfe4ed;padding:20px;border-radius:20px}
      .kc-meal h3{margin:0;font-size:22px}.kc-meal li{padding:4px 9px;border-radius:9px;background:#def6eb;color:#195940;font-size:14px}
      .kc-meal article p{margin:0 0 12px;flex:1}.kc-meal footer{margin-top:22px}
    `}</style>
  </main>
}