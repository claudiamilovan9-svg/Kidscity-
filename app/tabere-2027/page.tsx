import Link from "next/link";
import { pageSeo } from "@/lib/seo";
export const metadata=pageSeo("/tabere-2027");

const active="https://tabereactivecopii.ro/";
const camps=[
  {name:"Schi la Kopaonik, Serbia",month:"Februarie",days:"22–27",min:10,max:16,fromTM:true,org:"Haiduc Schior",note:"Cinci nopți și transport cu microbuzul din Timișoara. Cere tariful actual după încheierea promoției din decembrie.",url:"https://taberehaiduc.ro/tabere-de-iarna/schi/"},
  {name:"Schi în Poiana Brașov",month:"Februarie",days:"22–27",min:6,max:14,org:"Tabere și Circuite",note:"Schi cu instructori și activități după pârtie. Verifică dacă prețul include echipamentul și accesul la instalații.",url:"https://taberesicircuite.ro/tabara-schi-copii-poiana-brasov-22-27-02-2027/"},
  {name:"Tabără militară la Predeal",month:"Iulie",days:"11–16",min:8,max:13,org:"Army Camp & Travel",note:"Seria 4, cu cazare anunțată la Timișul de Sus. Confirmă locul final de cazare înainte de rezervare.",url:"https://tabaramilitara.com/tabere/tabara-militara-copii/11-iulie-16-iulie-2027/"},
  {name:"Moeciu de Sus",month:"Iulie",days:"13–17",min:8,max:11,org:"Tabere Active Copii",note:"Plimbări pe dealuri și activități la munte. Tarif afișat la verificare: 2.650 lei/copil.",url:active},
  {name:"Valea Cernei",month:"August",days:"15–20",min:8,max:12,org:"Tabere Active Copii",note:"Cascade și excursie cu barca pe Dunăre. Tarif afișat la verificare: 3.240 lei/copil.",url:active},
  {name:"Retezatul Mic",month:"August",days:"16–21",min:10,max:13,org:"Tabere Active Copii",note:"Trasee montane și chei. Întreabă despre durata drumețiilor. Tarif afișat la verificare: 3.140 lei/copil.",url:active}
];

const dayCamps=[
  {name:"Bee Friends",edition:"Vara 2026 · Lipovei",hours:"07:30–18:00",end:18,age:"Vârsta se confirmă la centru",info:"Sosire recomandată între 07:30 și 09:00, preluare între 16:30 și 18:00. Programul includea mic dejun, prânz și gustare.",url:"https://beefriends.ro/summerschool"},
  {name:"YuHuu Learning",edition:"Școală de vară · ediție nedatată",hours:"08:00–18:00",end:18,age:"4–11 ani",info:"Program complet sau intervale de 08:00–13:00 și 12:00–18:00. Prânzul și gustările se plăteau separat.",url:"https://yuhuulearning.ro/servicii/scoala-de-vara-yuhuu-learning/"},
  {name:"Kids Community",edition:"Vara 2026 · Calea Șagului",hours:"08:30–17:00",end:17,age:"6–12 ani",info:"Descrierea școlii de vară indică 08:30, iar orarul general de vacanță indică 08:00. Confirmă ora de primire. Masa și excursiile se plăteau separat.",url:"https://www.thekidscommunity.com/vacante"},
  {name:"Centrul Camelot",edition:"Octombrie 2026 · Str. Constantin cel Mare 26",hours:"08:30–17:00",end:17,age:"3–12 ani",info:"Tabăra urbană de toamnă a avut activități creative, prânz și gustări. Întreabă dacă se organizează și în alte vacanțe.",url:"https://www.onevent.ro/evenimente/tabara-urbana-la-centrul-camelot-26-30-octombrie/"}
];

export default async function Camps({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
  const p=await searchParams;
  const months=["Februarie","Iulie","August"];
  const ages=Array.from({length:11},(_,i)=>String(i+6));
  const month=months.find(m=>p.luna===m)||"";
  const age=ages.find(a=>p.varsta===a)||"";
  const tm=p.plecare==="tm";
  const list=camps.filter(c=>(!month||c.month===month)&&(!age||(c.min<=Number(age)&&Number(age)<=c.max))&&(!tm||c.fromTM));
  const late=p.preluare==="18";
  const dayList=dayCamps.filter(c=>!late||c.end>=18);
  const base={...(month?{luna:month}:{}),...(age?{varsta:age}:{}),...(tm?{plecare:"tm"}:{})};
  return <main className="camp27">
    <Link href="/ghid-familie">← Ghidul familiei</Link>
    <header><small>FEBRUARIE · IULIE · AUGUST</small><h1>Tabere 2027</h1><a href="#zi">Cauți o tabără de zi în Timișoara? Compară orarele ↓</a>
    <p>În Timiș, săptămâna de vacanță este 22–28 februarie. <a href="https://educa.ro/calendar-scolar/timis">Vezi calendarul școlar ↗</a></p>
    <p>Pentru seriile cu cazare, datele sunt cele anunțate de organizatori la 1 ianuarie 2027. Confirmă locurile, costul total și transportul înainte de rezervare.</p></header>
    <form method="get" action="/tabere-2027#serii" key={[month,age,tm].join("-")}>
      {late&&<input type="hidden" name="preluare" value="18"/>}
      <label>Luna<select name="luna" defaultValue={month}><option value="">Toate</option>{months.map(m=><option key={m}>{m}</option>)}</select></label>
      <label>Vârsta la plecare<select name="varsta" defaultValue={age}><option value="">Toate</option>{ages.map(a=><option value={a} key={a}>{a} ani</option>)}</select></label>
      <label><input name="plecare" type="checkbox" value="tm" defaultChecked={tm}/> Plecare anunțată din Timișoara</label>
      <button>Arată taberele</button><Link href="/tabere-2027">Șterge filtrele</Link>
    </form>
    <h2 id="serii">{list.length===1?"O serie":list.length+" serii"} cu date publicate</h2>
    {!list.length&&<p>Nu avem o serie pentru această combinație. <Link href="/tabere-2027">Vezi toate taberele</Link></p>}
    <section>{list.map(c=><article key={c.name}>
      <small>{c.days} {c.month.toLowerCase()} · {c.min}–{c.max} ani</small>
      <h3>{c.name}</h3><strong>{c.org}</strong><p>{c.note}</p>
      {!c.fromTM&&<p>Plecarea din Timișoara nu este confirmată.</p>}
      <a href={c.url} target="_blank" rel="noopener noreferrer">Vezi oferta organizatorului ↗</a>
    </article>)}</section>
    <h2 id="zi">Tabere de zi în Timișoara</h2>
    <p><strong>Fără serii confirmate pentru 2027 la verificarea din 1 ianuarie.</strong> Orarele și vârstele de mai jos sunt orientative, din programe anterioare sau nedatate. Confirmă perioada, ora de preluare și costul meselor înainte să îți planifici vacanța.</p>
    <nav aria-label="Orar tabere de zi">
      <Link aria-current={!late?"page":undefined} href={{pathname:"/tabere-2027",query:base,hash:"zi"}}>Toate programele</Link>
      <Link aria-current={late?"page":undefined} href={{pathname:"/tabere-2027",query:{...base,preluare:"18"},hash:"zi"}}>Program până la 18:00</Link>
    </nav>
    <section aria-label="Programe de zi orientative">{dayList.map(c=><article key={c.name}>
      <small>{c.edition}</small><h3>{c.name}</h3><strong>{c.hours} · {c.age}</strong>
      <p>{c.info}</p><a href={c.url} target="_blank" rel="noopener noreferrer">Vezi programul publicat ↗</a>
    </article>)}</section>
    <aside><h2>În așteptarea seriilor de vară</h2><p>Haiduc Adventure Club încă nu a publicat datele. <a href="https://taberehaiduc.ro/tabere-de-vara/">Urmărește anunțul organizatorului ↗</a></p>
    <Link href="/weekend?km=100">Preferi o excursie de o zi? Vezi destinațiile apropiate →</Link></aside>
    <style>{`
    .camp27{max-width:1080px;margin:auto;padding:20px 16px 100px;color:#213452;line-height:1.55}
    .camp27 a{color:#443681;font-weight:700;text-decoration:underline;text-underline-offset:3px}
    .camp27 header,.camp27 aside{padding:clamp(18px,4vw,36px);background:#e2f5ee;margin:18px 0;border-radius:22px}
    .camp27 h1{font-size:clamp(32px,5vw,50px);margin:0}.camp27 h2{scroll-margin-top:155px}
    .camp27 small{color:#17624e;font-weight:800;letter-spacing:.7px}
    .camp27 form{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
    .camp27 select,.camp27 button{display:block;font:inherit;border:1px solid #969ab2;border-radius:12px;padding:10px 14px;background:white;color:inherit}
    .camp27 button{color:white;background:#493891;cursor:pointer;font-weight:700}
    .camp27 section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px}
    .camp27 nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
    .camp27 nav a{padding:10px 15px;border-radius:22px;background:#efedff}
    .camp27 nav a[aria-current]{background:#493891;color:white;text-decoration:none}
    .camp27 article{display:flex;flex-direction:column;background:white;border:1px solid #dae2eb;padding:22px;border-radius:20px}
    .camp27 h3{margin:8px 0;font-size:22px}.camp27 article a{margin-top:auto}.camp27 aside{background:#fff2d9}
    `}</style>
  </main>
}