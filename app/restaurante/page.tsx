import Link from "next/link";
import { pageSeo } from "@/lib/seo";
export const metadata=pageSeo("/restaurante");

const venues=[
  {town:"Timișoara",name:"Casa Bunicii Garden",tags:["Joacă la interior","Joacă afară","Scaun de masă","Meniu pentru copii","Schimbat scutece"],tip:"Cere o masă aproape de intrarea în zona de joacă. Întreabă ce include meniul pentru copii și în ce condiții se oferă.",url:"https://www.casa-bunicii.ro/restaurant-loc-joaca-timisoara"},
  {town:"Timișoara",name:"Restaurant Senator",tags:["Joacă afară","Terasă"],tip:"Locul de joacă este în grădină. Verifică dacă grădina este deschisă în ziua vizitei și dacă poți rezerva o masă lângă ea.",url:"https://www.complexsenator.ro/ro/loc-de-joaca-pentru-copii"},
  {town:"Timișoara",name:"Old House",tags:["Terasă","Loc de joacă"],tip:"Restaurantul menționează locul de joacă în oferta pentru evenimente. Întreabă dacă se poate folosi și la o masă obișnuită.",url:"https://oldhousetimisoara.ro/evenimente/"},
  {"name":"Casa Bunicii Dumbrăvița","town":"Dumbrăvița","tags":["Joacă la interior","Joacă afară","Scaun de masă","Meniu pentru copii","Schimbat scutece"],"tip":"Există zone de joacă atât înăuntru, cât și afară. Cere un scaun pentru copil când rezervi.","url":"https://www.casa-bunicii.ro/restaurant-loc-de-joaca-dumbravita"},
  {"name":"Flonta","town":"Giroc","tags":["Loc de joacă","Terasă"],"tip":"Flonta Kids este lângă terasă. Întreabă despre programul spațiului de joacă și costul accesului.","url":"https://flonta.ro/restaurant"},
  {"name":"DAF Junior","town":"Giroc","tags":["Loc de joacă","Terasă"],"tip":"Confirmă dacă accesul la joacă este inclus în rezervarea mesei.","url":"https://www.ghid-turistic.ro/despre/restaurant-daf-junior/"},
  {"name":"GUAU Bistro","town":"Moșnița Nouă","tags":["Loc de joacă","Meniu pentru copii","Terasă"],"tip":"Locul de joacă este lângă terasă. Pentru o masă în familie, cere și meniul celor mici.","url":"https://guau.ro/guau-bistro/"},
  {"name":"Villino Verde","town":"Moșnița Nouă","tags":["Loc de joacă"],"tip":"Verifică dacă restaurantul primește familii în ziua aleasă sau găzduiește un eveniment privat.","url":"https://www.soimiinuntilor.ro/profile-140026-restaurant-villino-verde"},
  {"name":"La Puiu Bănățeanul","town":"Moșnița Nouă","tags":["Meniu pentru copii"],"tip":"Întreabă ce porții pentru copii sunt disponibile în ziua vizitei.","url":"https://ghidonline.ro/restaurante/mosnita-noua/la-puiu-banateanul"},
  {"name":"La Renaissance","town":"Timișoara","tags":["Loc de joacă"],"tip":"Restaurant în zona Dâmbovița, lângă lacul Aurora. Verifică dacă zona de joacă este deschisă.","url":"https://www.clubulcopiilor.ro/locatie/la-renaissance/"},
  {"name":"Unique Events","town":"Timișoara","tags":["Joacă afară","Terasă"],"tip":"În curte sunt un tobogan și un balansoar. Verifică disponibilitatea meselor în afara evenimentelor.","url":"https://www.clubulcopiilor.ro/locatie/unique-events/"},
  {"name":"Zero Gravity","town":"Ghiroda","tags":["Meniu pentru copii"],"tip":"Restaurant cu vedere spre tunelul de vânt. Întreabă dacă poți rezerva o masă cu vedere la zboruri.","url":"https://zerogravitycenter.ro/restaurant"},
  {"name":"Restaurant Serenity","town":"Timișoara","tags":["Meniu pentru copii"],"tip":"Meniul de livrare include preparate pentru copii. Confirmă că sunt disponibile și în restaurant înainte să mergi.","url":"https://glovoapp.com/ro/ro/timisoara/stores/restaurant-serenity-tim"},
  {"name":"Rigatoni Pasta Bar – Shopping City","town":"Timișoara","tags":["Meniu pentru copii"],"tip":"O oprire în timpul cumpărăturilor. Întreabă ce variante de paste sunt disponibile în porții mici.","url":"https://ghidonline.ro/restaurante/timisoara/rigatoni-pasta-bar-shopping-city-timisoara"},
  {"name":"Aragosta","town":"Timișoara","tags":["Joacă la interior","Joacă afară","Terasă"],"tip":"Pentru petreceri de familie. Verifică dacă este necesară rezervarea întregului spațiu.","url":"https://www.clubulcopiilor.ro/locatie/aragosta-restaurant/"}
];
const towns=Array.from(new Set(venues.map(v=>v.town)));
const tags=Array.from(new Set(venues.flatMap(v=>v.tags)));
export default async function Restaurants({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const params=await searchParams;
  const tag=tags.find(t=>t===params.facilitate);
  const town=towns.find(t=>t===params.localitate);
  const list=venues.filter(v=>(!town||town===v.town)&&(!tag||v.tags.includes(tag)||(tag==="Loc de joacă"&&v.tags.some(t=>t.startsWith("Joacă")))));
  const href=(localitate?:string,facilitate?:string)=>({pathname:"/restaurante",query:{...(localitate?{localitate}:{}),...(facilitate?{facilitate}:{})}});
  return <main className="kc-meal">
    <Link href="/ghid-familie">← Ghidul familiei</Link>
    <header><small>TIMIȘOARA ȘI ÎMPREJURIMI · IEȘIRI ÎN FAMILIE</small>
      <h1>La masă cu copiii</h1>
      <p>Alege ce contează pentru familia ta. Afișăm facilitățile menționate în sursele publice. Dacă lipsește o facilitate din listă, întreabă direct la rezervare.</p>
    </header>
    <h2>Unde mergeți?</h2>
    <nav aria-label="Localitate">
      <Link aria-current={!town?"page":undefined} href={href(undefined,tag)}>Toate localitățile</Link>
      {towns.map(t=><Link key={t} aria-current={town===t?"page":undefined} href={href(t,tag)}>{t}</Link>)}
    </nav>
    <h2>Ce vă trebuie?</h2>
    <nav aria-label="Filtrează după facilitate">
      <Link aria-current={!tag?"page":undefined} href={href(town)}>Toate</Link>
      {tags.map(t=><Link key={t} aria-current={tag===t?"page":undefined} href={href(town,t)}>{t==="Loc de joacă"?"Orice loc de joacă":t}</Link>)}
    </nav>
    <h2>{list.length===1?"Un restaurant":list.length+" restaurante"}</h2>
    {!list.length&&<p>Nu am găsit această combinație. <Link href="/restaurante">Șterge filtrele</Link></p>}
    <div>{list.map(v=><article key={v.name}>
      <small>{v.town}</small><h3>{v.name}</h3>
      <ul>{v.tags.map(t=><li key={t}>{t}</li>)}</ul>
      <p>{v.tip}</p>
      <a href={v.url} target="_blank" rel="noopener noreferrer">Sursa · {new URL(v.url).hostname.replace(/^www\./,"")} ↗</a>
      <a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(v.name+", "+v.town+", Timiș, România")} target="_blank" rel="noopener noreferrer">Vezi pe hartă ↗</a>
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