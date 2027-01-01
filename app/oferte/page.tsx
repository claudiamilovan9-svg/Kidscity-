import { getCatalogProviders } from "@/lib/provider-catalog";
import Link from "next/link";
import { bucharestDayKey } from "@/lib/catalog-search";

export const dynamic = "force-dynamic";
export const metadata={alternates:{canonical:"/oferte"},title:"Oferte și reduceri pentru familii în Timișoara",description:"Compară biletele de familie și descoperă intrări gratuite pentru copii în Timișoara."};
const filters=[["toate","Toate"],["apa","Aquapark și piscine"],["cinema","Cinema"],["joaca","Locuri de joacă"],["masa","Restaurante"],["cultura","Muzee și spectacole"],["petreceri","Aniversări"],["gratuit","Gratuități"]];
type Offer={freeEntry?:{title:string;conditions:string};name:string;tags:string[];icon:string;color:string;headline:string;info:string;terms:string;link:string;places:string[];checked:string;start?:string;end?:string};
const offers:Offer[]=[
 {name:"Amazonia Aquapark",tags:["apa"],freeEntry:{title:"Intrare gratuită pentru copiii sub 4 ani",conditions:"Adulții și copiii de 4 ani sau mai mari plătesc intrarea. Verifică tarifele înainte de rezervare."},icon:"🏊",color:"#dff3ff",headline:"Economisești până la 65 lei",info:"O zi la aquapark pentru doi adulți și 1–3 copii. Tabelul compară pachetul cu biletele individuale la tarif întreg (140 lei/adult și 85 lei/copil).",terms:"Tariful întreg se aplică în weekend, de sărbători, în minivacanțe și în vacanțele școlare din Timiș. Parcarea nu este inclusă în aceste perioade. Copiii sub 4 ani intră gratuit. Verifică tariful de copil înainte de rezervare.",link:"https://www.amazonia.ro/en/tickets/",places:["Amazonia Aquapark, Strada Avram Imbroane 56"],checked:"2026-12-23"},
 {name:"Cinema City",tags:["cinema"],icon:"🎬",color:"#eee6ff",headline:"Adulții plătesc preț de copil",info:"Alege Family 2 pentru un adult și un copil sau Family 3 ori 4 pentru trei sau patru persoane, cu minimum un copil și maximum doi adulți. Prețul depinde de proiecție.",terms:"Zilnic, la animații dublate cu clasificarea AG, în 2D sau 3D. Vârsta copilului este de 0–10 ani. Sunt excluse avanpremierele, 4DX, IMAX și VIP. Ochelarii 3D se plătesc separat.",link:"https://www.cinemacity.ro/static/ro/ro/cinema-terms-and-conditions",places:["Cinema City Iulius Mall","Cinema City Shopping City"],checked:"2026-12-23"},
 {name:"Muzeul Satului Bănățean",tags:["cultura"],freeEntry:{title:"Intrare gratuită pentru elevi și preșcolari",conditions:"Adulții plătesc intrarea. Evenimentele speciale pot avea tarife separate."},icon:"🌳",color:"#dcf5e7",headline:"Gratuit pentru elevi și preșcolari",info:"Pentru doi adulți și doi elevi, intrarea la muzeu costă în total 40 lei.",terms:"Biletul obișnuit costă 20 lei pentru adulți și 5 lei pentru studenți sau pensionari. Verifică separat programul și tarifele evenimentelor speciale.",link:"https://muzeulsatuluibanatean.ro/",places:["Muzeul Satului Bănățean"],checked:"2026-12-23"}
];
const date=(key:string)=>new Date(key+"T12:00Z").toLocaleDateString("ro-RO",{day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Bucharest"});
export default async function Deals({searchParams}:{searchParams:Promise<{tip?:string}>}){
 const today=bucharestDayKey(new Date());
 const tip=(await searchParams).tip;
 const chosen=filters.find(([id])=>id===tip)?.[0]??"toate";
 const active=offers.filter(o=>(!o.start||today>=o.start)&&(!o.end||today<=o.end));
 const list=active.filter(o=>chosen==="gratuit" ? Boolean(o.freeEntry) : chosen==="toate"||o.tags.includes(chosen));
 const providers = chosen==="gratuit" ? await getCatalogProviders().catch(()=>null) : [];
 const freeGroups = (providers ?? []).map(provider=>({
   ...provider, activities:provider.activities.filter(a=>/^(gratuit[ăe]?|intrare liberă|acces liber|0\s*lei)(?:\s|$)/i.test(a.price_label?.trim() ?? ""))
 })).filter(p=>p.activities.length>0);
 return <main className="kc-deals">
 <style>{`
 .kc-deals{max-width:1120px;margin:auto;padding:18px 14px 120px;color:#253047;line-height:1.5}
 .kc-deals h1{font-size:clamp(28px,5vw,42px);line-height:1.12;margin:14px 0 8px}
 .kc-deals nav{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
 .kc-deals a{color:#49358c;font-weight:750}
 .kc-deals nav a,.kc-deals footer a{background:#f1edff;padding:11px 13px;border-radius:14px;text-decoration:none;font-size:15px;min-height:44px}
 .kc-deals a[aria-current],.kc-deals footer a:first-child{background:#5436a4;color:white}
 .kc-deals section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:16px;align-items:start}
 .kc-deals article{padding:18px;border-radius:23px;min-width:0;overflow-wrap:anywhere}
 .kc-deals h2{font-size:21px;line-height:1.25;margin:0 0 10px}
 .kc-deals p{margin:10px 0}
 .kc-deals table{width:100%;font-size:14px;background:white;border-radius:12px;border-spacing:0;border-collapse:separate}
 .kc-deals td,.kc-deals th{padding:7px 4px;text-align:center}
 .kc-deals footer{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px;background:transparent;padding:0}
 .kc-deals footer a{background:white}
 `}</style>
 <Link href="/">← Acasă</Link>
 <h1>Oferte și reduceri pentru familii</h1>
 <p>Timișoara · Alege o categorie și vezi cât plătiți împreună.</p>
 <nav aria-label="Filtrează ofertele">{filters.map(([id,label])=><Link key={id} href={id==="toate"?"/oferte":"/oferte?tip="+id} aria-current={chosen===id?"page":undefined} scroll={false} prefetch={false}>{label}</Link>)}</nav>
 {chosen==="gratuit"&&<>
 <h2>Cursuri, activități și locuri gratuite</h2>
 <p>Verifică locurile disponibile și condițiile de înscriere la organizator.</p>
 <p><Link href="/gratuit">Caută după vârstă sau localitate</Link> · <Link href="/gratuit#calendar-evenimente">Evenimente gratuite →</Link></p>
 {!providers && <p role="alert">Catalogul nu s-a încărcat. <Link href="/gratuit">Deschide activitățile gratuite</Link></p>}
 {[false,true].map(conditional=>{
   const groups=freeGroups.map(p=>({...p,activities:p.activities.filter(a=>conditional!==/^(gratuit[ăe]?|intrare liberă|acces liber|0\s*lei)$/i.test(a.price_label?.trim() ?? ""))}))
     .filter(p=>p.activities.length).sort((a,b)=>b.activities.length-a.activities.length);
   if(!groups.length)return null;
   const label=conditional?"Gratuități cu condiții":"Activități gratuite";
   return <div key={label} style={{marginBottom:22}}>
     {conditional&&<h2>{label}</h2>}
     <section aria-label={label}>{groups.map(p=><article key={p.slug} style={{background:conditional?"#fff0d5":"#e4f7ef"}}>
       <h3 style={{marginTop:0}}>{p.name}</h3>
       <ul style={{paddingLeft:20}}>{p.activities.map(a=><li key={a.slug}>{a.activity_title}{conditional&&<strong> · {a.price_label}</strong>}</li>)}</ul>
       <Link href={"/furnizori/"+p.slug}>Detalii și contact →</Link>
     </article>)}</section>
   </div>;
 })}
 <h2>Intrări gratuite pentru copii</h2>
 </>}
 {!list.length&& !freeGroups.length&&<p>Nu avem încă oferte verificate în această categorie. <Link href="/oferte">Vezi toate ofertele →</Link></p>}
 <section aria-label="Oferte disponibile">{list.map(o=><article key={o.name} style={{background:o.color}}>
 <h2>{o.icon} {o.name}</h2>
 {chosen==="gratuit" && o.freeEntry ? <><strong style={{color:"#49358c",fontSize:18}}>{o.freeEntry.title}</strong><p>{o.freeEntry.conditions}</p></> : <>
 <strong style={{color:"#49358c",fontSize:18}}>{o.headline}</strong>
 <p>{o.info}</p>
 {o.name==="Amazonia Aquapark"&&<table><thead><tr><th>Copii</th><th>Pachet</th><th>Economie</th></tr></thead><tbody>{[320,390,470].map((price,i)=><tr key={price}><td>{i+1}</td><td>{price} lei</td><td><strong>{280+(i+1)*85-price} lei</strong></td></tr>)}</tbody></table>}
 <p>{o.terms}</p></>}
 <small>{o.end?"Până la "+date(o.end):"Fără termen anunțat"} · Verificat pe {date(o.checked)}</small>
 {Date.parse(today)-Date.parse(o.checked)>=30*86400000&&<p><strong>Tarifele necesită reverificare. Consultă sursa oficială.</strong></p>}
 <footer><a href={o.link} target="_blank" rel="noopener noreferrer">Oferta oficială ↗</a>
 {o.places.map(place=><a key={place} href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place+", Timișoara, România")} target="_blank" rel="noopener noreferrer">📍 {o.places.length>1?place.replace("Cinema City ",""):"Hartă"}</a>)}</footer>
 </article>)}</section>
 </main>
}
