import { pageSeo } from "@/lib/seo";
import ActivityDirectory from "@/components/activity-directory";
import Image from "next/image";
import Link from "next/link";

export const metadata = pageSeo("/aniversari");

const sections = [
  {id:"locatii",icon:"🎈",title:"Locații și petreceri",note:"Spații de joacă și pachete aniversare",color:"#ffe8df", providers:[
    ["Micul Soare","Petreceri tematice pentru copii mici la locul de joacă.","https://miculsoare.ro/","Timișoara"],
    ["Magic Town","Pachete de petrecere cu spațiu de joacă și decor tematic.","https://www.magic-town.ro/pachete-petreceri-copii-timisoara/"],
    ["Zero Gravity Center","Pachete aniversare pentru copii.","https://zerogravitycenter.ro/kids/aniversari-copii-timisoara"],
    ["Camelot Playground","Petreceri private tematice; joacă la interior și exterior.","https://camelotplayground.ro/","Timișoara"],
    ["Energy Kids – Iulius Town","Centru de joacă cu încăperi dedicate petrecerilor.","https://energykids.ro/despre-noi/","Timișoara"],
    ["Noso","Pachete pentru petreceri de copii.","https://noso.ro/pachet-petrecere/","Timișoara"],
    ["Joben Kids Party","Spațiu dedicat evenimentelor private pentru copii.","https://jobenkidsparty.ro/"],
    ["KidsPark Dumbrăvița","Joacă la interior și exterior; petreceri aniversare.","https://www.clubulcopiilor.ro/locatie/kids-park/","Dumbrăvița"],
    ["Kiddo4Play","Spațiu de joacă și petreceri pentru copii.","https://www.evepla.com/RO/Dumbravita/165850993274510/Kiddo4Play","Dumbrăvița"],
    ["Casa Bunicii Dumbrăvița","Restaurant cu loc de joacă și posibilitate de organizare a petrecerilor pentru copii.","https://www.casa-bunicii.ro/restaurant-loc-de-joaca-dumbravita","Dumbrăvița"],
    ["Inovo Play","Spațiu de joacă interior și exterior, cu petreceri private.","https://inovoplay.ro/","Urseni"]]},
  {id:"animatori",icon:"🎭",title:"Animatori și mascote",note:"Personaje și divertisment",color:"#ebe5ff",providers:[
    ["Arena Jocurilor","Mascote, dans, jocuri și fotografii la momentul tortului.","https://arena-jocurilor.ro/mickey_minnie.html","Timișoara"],
    ["Degetu’ Mic","Animatori și mascote pentru petreceri de copii.","https://degetumic.ro/petreceri-pentru-copii/"],
    ["Zero Gravity Center","Animator disponibil în pachetul Gravity Entertainment, la locație.","https://zerogravitycenter.ro/evenimente-private"],
    ["Lela Crăciunela","Animatori pentru petreceri de copii.","https://lelacraciunela.ro/tarife"],
    ["Naty Party","Servicii de animație pentru copii în Timiș.","https://www.animatoripetreceri.ro/"],
    ["Prichindeii Veseli","Echipă de divertisment pentru copii; consultă oferta.","https://prichindeiiveseli.ro/"]]},
  {id:"torturi",icon:"🧁",title:"Cofetării și torturi",note:"Torturi aniversare la comandă",color:"#fff0d5",providers:[
    ["Cofetăria Trandafirul","Torturi aniversare. Consultă modelele și contactează cofetăria pentru comandă.","https://cofetariatrandafirultm.ro/delicii/torturi-aniversare","Timișoara"],
    ["Savor","Torturi și prăjituri artizanale pentru evenimente.","https://cofetarieartizanalasavor.ro/","Timișoara"],
    ["Cofetăria Codrina","Torturi tematice pentru copii.","https://www.cofetariacodrina.ro/torturi-pentru-copii/"],
    ["Cofetăria Andalusia","Torturi aniversare și prăjituri.","https://cofetariaandalusia.ro/"],
    ["Colțul Dulce – Sânandrei","Torturi personalizate și candy bar; livrare în Timișoara.","https://coltuldulce.ro/"],
    ["MissCake","Torturi aniversare pentru copii; profil în director local.","https://www.timisoreni.ro/despre/misscake/"]]},
  {id:"decoruri",icon:"🎀",title:"Decoruri",note:"Baloane și decor tematic",color:"#fce5f0",providers:[
    ["Degetu’ Mic","Aranjamente cu baloane și decor aniversar.","https://degetumic.ro/petreceri-pentru-copii/"],
    ["Magic Town","Decor tematic inclus în anumite pachete la locație.","https://www.magic-town.ro/pachete-petreceri-copii-timisoara/"],
    ["Prichindeii Veseli","Arcade din baloane pentru evenimente.","https://prichindeiiveseli.ro/"],
    ["Adamy Events","Decoruri aniversare cu baloane și arcade.","https://adamy-events-timisoara.webnode.ro/"]]},
  {id:"fotografi",icon:"📷",title:"Fotografi",note:"Amintiri de la petrecere",color:"#e1edff",providers:[
    ["Degetu’ Mic","Servicii foto și cabină foto pentru evenimente.","https://degetumic.ro/petreceri-pentru-copii/"],
    ["PhotoJohnyc","Fotografie și filmare la petreceri și aniversări.","https://www.photojohnyc.com/"],
    ["Focalizat Studio","Ședințe foto aniversare pentru copii în studio.","https://focalizat.studio/"]]}
];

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
    <Link href="/aniversari/planificator" className="party-cta"><span aria-hidden="true">🎂</span><div><strong>Petrecerea copilului meu</strong><small>Planifică bugetul, invitații, furnizorii și creează invitații digitale gratuite.</small></div><b aria-hidden="true">→</b></Link>
    <style>{`
    .birthday-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
    .birthday-tools a,.birthday-tools button{display:inline-flex;align-items:center;min-height:44px;padding:10px 13px;border:0;border-radius:14px;background:#eeeaff;color:#442f87;font:inherit;font-weight:700;text-decoration:none;cursor:pointer}
    .birthday-tools a[aria-current],.birthday-tools button{background:#53349b;color:white}
    .birthday-tools input{flex:1;min-width:0;width:100%;padding:10px;border:1px solid #aaa1c7;border-radius:12px;font-size:16px}
    `}</style>
    <div className="birthday-tools"><Link href="/aniversari/planificator#buget">💰 Calculează bugetul</Link><Link href="/aniversari/planificator#invitatie">💌 Creează invitația</Link></div>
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
