import { createClient } from "@supabase/supabase-js";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Temišvar sa decom – vodič za porodični izlet | KidsCity";
const description = "Šta raditi sa decom u Temišvaru? Izaberite kratku šetnju, park, igraonicu ili muzej i otvorite mapu na telefonu.";
const preview = "https://www.kidscityapp.ro/images/temisvar-sa-decom.jpg";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/sr" },
  openGraph: { title, description, locale: "sr_RS", url: "/sr", type: "website", siteName: "KidsCity",
    images: [{ url: preview, width: 1200, height: 630, type: "image/jpeg", alt: "Temišvar sa decom – porodica ispred katedrale u Temišvaru" }] },
  twitter: { card: "summary_large_image", title, description, images: [preview] }
};

const locations: Record<string, [string,string]> = {
  "Piața Victoriei": ["Piața Victoriei", ""],
  "Parcul Copiilor Ion Creangă": ["Bulevardul Constantin Diaconovici Loga 43", "ChIJTej4eoddRUcR5RTJ0zW0SW0"],
  "MINA Timișoara Iulius Town": ["Parcare UBC 0, Iulius Town", "ChIJp9kX3a5nRUcRzJyhekXgLvA"],
  "Energy Kids Iulius Town": ["Iulius Town, Piața Consiliul Europei 2", "ChIJNf5qPmhnRUcRUWCmIh5juh4"],
  "Energy Kids Shopping City": ["Shopping City, Calea Șagului 100", "ChIJZXM5AAFdRUcRwplU1qJ2HP4"]
};
function mapUrl(place:string) {
  const [address,id] = locations[place];
  const params = new URLSearchParams({api:"1",query:address+", Timișoara, România"});
  if (id) params.set("query_place_id",id);
  return "https://www.google.com/maps/search/?"+params.toString();
}
const stops = [
  ["01  ·  CENTAR", "Šetnja kroz tri trga", "Krenite od trga Piața Victoriei, preko Piața Libertății do Piața Unirii. Neka deca usput pronađu tri različite boje fasada. Ako žurite, ostanite na prvom trgu.", "Piața Victoriei", "#fce9d9", "Cela ruta", "https://www.google.com/maps/dir/?api=1&origin=Piata+Victoriei+Timisoara+Romania&waypoints=Piata+Libertatii+Timisoara+Romania&waypoint_place_ids=ChIJ0VB2boBnRUcRbd6oILYHmdo&destination=Piata+Unirii+Timisoara+Romania&destination_place_id=ChIJqWvHt4FnRUcRkX1ZMMrN-Q0&travelmode=walking"],
  ["02  ·  NAPOLJU", "Dečji park Ion Creangă", "Za predah od razgledanja i igru na otvorenom potražite Parcul Copiilor. Ulaz je na bulevaru Constantin Diaconovici Loga 43.", "Parcul Copiilor Ion Creangă", "#ddf5eb", "", ""],
  ["03  ·  IULIUS TOWN", "MINA Temišvar", "Umetnost na velikim projekcijama na parkingu UBC 0. Pre kupovine karata proverite trajanje predstave i da li odgovara uzrastu deteta.", "MINA Timișoara Iulius Town", "#ebe6ff", "Program", "https://minamuseum.com/timisoara/program/"],
  ["04  ·  IULIUS TOWN", "Energy Kids", "Ako pada kiša, spojite igru i pauzu za ručak u istom kompleksu. Za kraću posetu pogledajte cenu igre za jedan sat.", "Energy Kids Iulius Town", "#ffedc5", "Cene i radno vreme", "https://energykids.ro/locatii/timisoara-iulius-town/"],
  ["05  ·  SHOPPING CITY", "Energy Kids na jugu grada", "Ako autobus staje u Shopping City centru, ovo je igraonica na adresi Calea Șagului 100. Na mapi se može pojaviti pod nazivom Energy Games.", "Energy Kids Shopping City", "#dceeff", "Cene i radno vreme", "https://energykids.ro/locatii/timisoara-shopping-city/"]
];
const translations:Record<string,string> = {
  "Atelierul lui Moș Crăciun – Art Your Winter": "Radionica Deda Mraza – Art Your Winter",
  "Trenulețul de Crăciun la Iulius Town": "Božićni vozić u centru Iulius Town",
  "Dialoguri vizuale – expoziție de artă": "Vizuelni dijalozi – izložba umetničkih radova",
  "Art Your Winter – expoziție de artă": "Art Your Winter – izložba umetničkih radova",
  "Patinoar de iarnă – Shopping City (program de confirmat)": "Klizalište – Shopping City (proverite termin)",
  "Carusel tematic de Crăciun": "Božićni ringišpil",
  "Nașterea Domnului – colinde (dimineața)": "Rođenje Hristovo – božićne pesme (ujutru)",
  "Petrecere de Crăciun la Noso": "Božićna zabava u Noso",
  "Recital de pian – Spărgătorul de nuci, Alice Bălan": "Klavirski recital – Krcko Oraščić, Alice Bălan",
  "Roată panoramică": "Panoramski točak",
  "Patinoar-circuit de Crăciun": "Božićna staza za klizanje",
  "Zeii Olimpului + În inima oceanului": "Bogovi Olimpa + U srcu okeana",
  "Trenuleț turistic de Crăciun": "Božićni turistički vozić",
  "Hexe: Regatul magiei": "Hexe: Kraljevstvo magije",
  "Nașterea Domnului – colinde (seara)": "Rođenje Hristovo – božićne pesme (uveče)",
  "Picasso en visite – vizită în familie": "Picasso en visite – porodična poseta",
  "Revelion 2027 în Piața Victoriei": "Doček 2027. na trgu Piața Victoriei",
  "Revelionul copiilor – YuHuu Learning": "Dečji doček Nove godine – YuHuu Learning",
  "Poveste de Crăciun": "Božićna priča",
  "Plimbare de Crăciun – bradul iluminat": "Božićna šetnja do osvetljene jelke",
  "Atelier creativ – Art Your Winter": "Kreativna radionica – Art Your Winter",
  "Crăciun fără semnal: Misiunea lui Yoyo": "Božić bez signala – Jojova misija",
  "10 ani cu Apolodor – expoziție de ilustrație": "10 godina sa Apolodorom – izložba ilustracija",
  "Angry Birds: Filmul 3": "Angry Birds: Film 3",
  "ANIMUS Arena – jocuri interactive pe podeaua LED (rezervare)": "ANIMUS Arena – interaktivne igre na LED podu (uz rezervaciju)",
  "Pinocchio + Crăciun + Poveștile ascunse": "Pinokio + Božić + Skrivene priče",
  "Maratonul de pictură – Art Your Winter": "Slikarski maraton – Art Your Winter",
  "Patinoar de Crăciun la Iulius Town": "Božićno klizalište u centru Iulius Town",
  "Nașterea Domnului – colinde (a doua zi de Crăciun)": "Rođenje Hristovo – božićne pesme (drugi dan Božića)",
  "Liliacul – operetă de Revelion": "Slepi miš – novogodišnja opereta",
  "Patinoar de iarnă – Shopping City": "Klizalište – Shopping City",
  "Picasso en visite – Marțea Liberă (ediție caritabilă)": "Picasso en visite – humanitarni program utorkom",
  "Asian Christmas Night – seară gastronomică (data și adresa de confirmat)": "Asian Christmas Night – gastronomsko veče (proverite datum i adresu)",
  "Dinozaurii + Egiptul antic": "Dinosaurusi + Stari Egipat",
  "Patinoar de Crăciun – Iulius Town (program de confirmat)": "Božićno klizalište – Iulius Town (proverite termin)",
  "Micul mamut: Aventuri în Africa": "Mali mamut – avanture u Africi",
  "Micuța Dorothy": "Mala Doroti",
  "Cotoi cu pălărioi": "Mačak sa šeširom",
  "Prințesele vikinge": "Vikinške princeze",
  "Atelier de desen – Cupluri celebre": "Radionica crtanja – poznati parovi",
  "Târgul de Crăciun – Peregrinii": "Božićni vašar – Peregrinii",
  "Târgul de Crăciun – Iulia Mazilu & Alexandra Cristescu": "Božićni vašar – Iulia Mazilu & Alexandra Cristescu",
  "Târgul de Crăciun – Clopoțeii Sfântului Nicolae": "Božićni vašar – Clopoțeii Sfântului Nicolae",
  "Târgul de Crăciun – Antonia Rădulescu": "Božićni vašar – Antonia Rădulescu",
  "Târgul de Crăciun – Lia Burg": "Božićni vašar – Lia Burg",
  "Târgul de Crăciun – Oana M": "Božićni vašar – Oana M",
  "Târgul de Crăciun – Ramona Orășanu": "Božićni vašar – Ramona Orășanu",
  "Târgul de Crăciun – Amyan": "Božićni vašar – Amyan",
  "Târgul de Crăciun – Ravi Hazzard": "Božićni vašar – Ravi Hazzard",
  "Târgul de Crăciun – Momento": "Božićni vašar – Momento",
  "Târgul de Crăciun – Sandro Machado": "Božićni vašar – Sandro Machado",
  "Târgul de Crăciun – Ana Kui & Band": "Božićni vašar – Ana Kui & Band",
  "Târgul de Crăciun – Artadem – colinde": "Božićni vašar – Artadem – božićne pesme",
  "Târgul de Crăciun – Ansamblul Luceafărul din Vârșeț": "Božićni vašar – Ansambl Luceafărul iz Vršca",
  "Târgul de Crăciun – Silvia Stoiana": "Božićni vašar – Silvia Stoiana",
  "Târgul de Crăciun – Chiupilă Laurențiu": "Božićni vašar – Chiupilă Laurențiu",
  "Târgul de Crăciun – Csasar Timeea": "Božićni vašar – Csasar Timeea",
  "Târgul de Crăciun – Spărgătorul de nuci": "Božićni vašar – Krcko Oraščić",
  "Târgul de Crăciun – Corul orașului Kikinda": "Božićni vašar – Gradski hor Kikinde",
  "Târgul de Crăciun – Sosirea lui Moș Crăciun": "Božićni vašar – Dolazak Deda Mraza",
  "Târgul de Crăciun – Zoran Demian": "Božićni vašar – Zoran Demian",
  "Târgul de Crăciun – Maryliss": "Božićni vašar – Maryliss",
  "Târgul de Crăciun – Andreea & Dragoș Moldovan": "Božićni vašar – Andreea & Dragoș Moldovan",
  "Rembrandt + Da Vinci": "Rembrant + Da Vinči"
};
const zone = "Europe/Bucharest";
const day = new Intl.DateTimeFormat("sv-SE",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"});
const when = new Intl.DateTimeFormat("sr-Latn-RS",{timeZone:zone,weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
export const dynamic = "force-dynamic";
async function Calendar({period}:{period:string}) {
  const now = new Date();
  const base = Date.parse(day.format(now)+"T12:00:00Z");
  const shift = (n:number)=>day.format(new Date(base+n*86400000));
  const weekday = new Date(base).getUTCDay();
  const sat = weekday===0 ? -1 : 6-weekday;
  const offset = period==="vikend" ? Math.max(0,sat) : period==="sutra" ? 1 : 0;
  const first = shift(offset), last=period==="vikend"?shift(sat+1):first;
  try {
    const db=createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co","sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r",{auth:{persistSession:false,autoRefreshToken:false}});
    const {data,error}=await db.from("kidscity_events").select("id,title,starts_at,ends_at,venue,source_url,verification_status")
      .eq("locality","Timișoara").in("verification_status",["verified","pending"])
      .gte("starts_at",new Date(base+(offset-1)*86400000).toISOString())
      .lt("starts_at",last+"T23:59:59Z").order("starts_at").limit(1000);
    if(error) throw error;
    const seen=new Set<string>();
    const rows=(data??[]).filter(e=>{
      const date=day.format(new Date(e.starts_at));
      const key=e.title+e.starts_at+e.venue;
      if(date<first||date>last||Date.parse(e.ends_at||e.starts_at)<now.getTime()||seen.has(key)||/Muntele Mic/.test(e.title))return false;
      seen.add(key);return true;
    });
    if(!rows.length)return <p>Za ovaj period trenutno nema najavljenih događaja. Izaberite drugi termin ili pogledajte ideje za šetnju ispod.</p>;
    return <section aria-label="Program">{[true,false].map(verified=>rows.filter(e=>(e.verification_status==="verified")===verified).map(e=>{
      const title=translations[e.title];
      return <article key={e.id} style={{background:verified?"#edf7ff":"#fff0d6"}}>
        <strong>{when.format(new Date(e.starts_at))}</strong>
        {!verified&&<b>Termin još nije potvrđen</b>}
        <h3>{title||<span lang="ro">{e.title}</span>}</h3>
        <p>{e.venue||"Timișoara"}</p>
        {title?<details><summary>Originalni naziv</summary><p lang="ro">{e.title}</p></details>:<small>Originalni naziv na rumunskom</small>}
        <nav>{/^https?:\/\//i.test(e.source_url)&&<a href={e.source_url}>Detalji kod organizatora ↗</a>}
        {e.venue&&<a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(e.venue+", Timișoara, România")}>Mapa ↗</a>}</nav>
      </article>
    }))}</section>;
  }catch{return <p>Program trenutno nije dostupan. <Link href="/evenimente">Pogledajte kalendar na rumunskom</Link></p>}
}
export default async function SerbianGuide({searchParams}:{searchParams:Promise<{dan?:string}>}) {
  const {dan}=await searchParams;
  const period=dan==="sutra"||dan==="vikend"?dan:"danas";
  return <main lang="sr-Latn" className="sr-guide">
    <style>{`
      .sr-guide{max-width:970px;margin:auto;padding:18px 16px 110px;color:#29214c;line-height:1.55}
      .sr-guide header{padding:clamp(22px,5vw,46px);border-radius:26px;background:#392574;color:white}
      .sr-guide h1{color:white;font-size:clamp(32px,6vw,56px);line-height:1.08;margin:14px 0}
      .sr-guide h2{color:#302552;font-size:23px;line-height:1.22;margin:10px 0}
      .sr-guide small{font-weight:800;letter-spacing:1.4px}
      .sr-guide section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px;margin:18px 0}
      .sr-guide article{padding:22px;border-radius:22px;display:flex;flex-direction:column;align-items:start}
      .sr-guide p{margin:8px 0 18px;max-width:62ch}
      .sr-guide nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}
      .sr-guide a{display:inline-flex;align-items:center;background:white;color:#442b90;padding:10px 14px;min-height:44px;border-radius:15px;text-decoration:underline;font-weight:700;font-size:15px}
      .sr-guide article:target{outline:3px solid #7352be}
      .sr-guide article{scroll-margin-top:180px}
    `}</style>
    <header><small>KIDSCITY  /  TIMIȘOARA</small><h1>Temišvar sa decom</h1>
      <p>Koliko vremena imate do polaska autobusa? Za sat vremena izaberite jedno mesto u blizini. Za pola dana spojite dve aktivnosti u istom delu grada.</p>
      <nav aria-label="Izaberite izlet"><a href="#dogadjaji">📅 Događaji</a><a href="#izlet-0">Šetnja</a><a href="#izlet-1">Park</a><a href="#izlet-2">Muzej</a><a href="#izlet-3">Igraonice</a></nav>
    </header>
    <div id="dogadjaji" style={{scrollMarginTop:170,marginTop:24}}>
      <h2>Događaji za decu u Temišvaru</h2>
      <p>Vreme je lokalno (Rumunija). Proverite termin, jezik programa i ulaznice pre polaska.</p>
      <nav aria-label="Izaberite period">{[["danas","Danas"],["sutra","Sutra"],["vikend","Vikend"]].map(([key,label])=><Link key={key} href={"/sr?dan="+key+"#dogadjaji"} aria-current={period===key?"page":undefined} style={{background:period===key?"#493180":"#eee8ff",color:period===key?"white":"#392574"}}>{label}</Link>)}</nav>
      <Calendar period={period}/>
    </div>
    <h2>Šetnje i igraonice</h2>
    <section aria-label="Predlozi za porodice">
      {stops.map(([tag,name,body,place,color,label,url],i)=><article key={place} id={"izlet-"+i} style={{background:color}}>
        <small>{tag}</small><h2>{name}</h2><p>{body}</p>
        <p lang="ro">📍 {locations[place][0]}, Timișoara</p>
        <nav aria-label={name}><a aria-label={"Google Maps · "+place} href={mapUrl(place)}>Mapa ↗</a>{url && <a href={url}>{label} ↗</a>}</nav>
      </article>)}
      <article style={{background:"#f9e3ef"}}><small>06  ·  PRE POLASKA</small><h2>Sačuvajte mesto povratka</h2><p>Označite mesto sastanka na mapi i proverite sa vodičem po kom vremenu se grupa okuplja. Ako dolazite automobilom, proverite zonu i način plaćanja parkinga.</p><nav><a href="https://www.timpark.ro/">TimPark ↗</a></nav></article>
    </section>
    <h2>Još ideja na rumunskom</h2><nav><Link href="/evenimente">Događaji i bioskop</Link><Link href="/locuri-de-joaca">Igraonice</Link><Link href="/sanatate">Zdravstvene ustanove</Link><Link href="/">KidsCity · RO</Link></nav>
  </main>;
}