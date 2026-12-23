import Money from "./money";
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
  "O poveste în glob – tehnică mixtă": "Priča u novogodišnjoj kugli – kombinovana tehnika",
  "Brad Carusel": "Jelka na vrtešci",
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
    if(!rows.length)return period==="danas"?<article style={{background:"#fff0d6"}}>Za danas nema više najavljenih događaja. Planirate sutrašnji izlet?<Link href="/sr?dan=sutra#dogadjaji">Pogledajte program za sutra →</Link></article>:<p>Za ovaj period trenutno nema najavljenih događaja. <a href="#gratis">Besplatne aktivnosti →</a></p>;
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
async function Rate(){
  try{
    const response=await fetch("https://api.frankfurter.dev/v2/rate/RON/RSD",{next:{revalidate:21600},signal:AbortSignal.timeout(2500)});
    if(response.ok){
      const quote=await response.json();
      const age=Date.now()-Date.parse(quote.date);
      if(quote.base==="RON"&&quote.quote==="RSD"&&Number.isFinite(quote.rate)&&quote.rate>0&&age>=0&&age<7*86400000)
        return <Money source="Frankfurter" date={quote.date} rate={quote.rate}/>;
    }
  }catch{ /* Keep the guide available without the rate service. */ }
  return <Money source="Poslednji sačuvani kurs NBS" date="2026-12-22" rate={22.0088}/>;
}

const shareText = encodeURIComponent("Temišvar sa decom 🇷🇴 • Rute, događaji i mesta za porodice https://www.kidscityapp.ro/sr");
const mapFor = (place:string) => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place+", Timișoara, România");
const places = [
 ["kupovina","Iulius Town","Za dan bez mnogo prevoza spojite kupovinu sa posetom muzeju MINA. Ako je lepo vreme, napravite pauzu u parku Iulius Gardens.","Piața Consiliul Europei 2","https://iuliustown.ro/ro/contact","Iulius Town","#e1f6ed"],
 ["shopping-city","Shopping City Timișoara","Kupovina i bioskop pod istim krovom. Pre kupovine karata proverite jezik filma. Oznaka „dublat” obično znači da je film sinhronizovan na rumunski.","Calea Șagului 100","https://www.shoppingcitytm.ro/magazine/cinema/cinema-city","Cinema City","#ffebd4"],
 ["rucak","Casa Bunicii · Unirii","Posle šetnje do trga Piața Unirii, svratite na ručak u blizini. Za dečji meni pitajte osoblje.","Strada Eugeniu de Savoya 7","https://www.casa-bunicii.ro/","Restoran","#fff0d6"],
 ["garden","Casa Bunicii Garden","Za dužu pauzu tu su igraonice u restoranu i u bašti, stolice za decu i prostor za presvlačenje beba.","Mareșal Alexandru Averescu 1B","https://www.casa-bunicii.ro/restaurant-loc-joaca-timisoara","Za porodice","#ffe6ed"],
 ["voda","Akvapark Amazonia","Topli bazeni, tobogani i igre u vodi za decu. U cenu ulaznice za akvapark uključeni su i treninzi AquaFit od 20 minuta.","Strada Avram Imbroane 56","https://www.amazonia.ro/en/tickets/","Cene i kupovina · EN","#dceeff"]
];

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
      .sr-guide [id]{scroll-margin-top:180px}
      .sr-guide article{min-width:0;overflow-wrap:anywhere}
      .sr-guide button,.sr-guide summary{cursor:pointer;font:inherit;font-weight:700;color:#442b90;padding:10px 0}
      .sr-guide button{background:white;border:0;border-radius:12px;padding:10px 16px}
      .sr-guide .shortcuts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr))}
      .sr-guide .shortcuts a{justify-content:center;text-decoration:none;padding:10px 5px}
      .sr-guide .shortcuts a:nth-child(3n+1){background:#ffe5cb}
      .sr-guide .shortcuts a:nth-child(3n+2){background:#d6f6eb}
      .sr-guide .shortcuts a:nth-child(3n){background:#efe6ff}
      .sr-guide a:hover,.sr-guide a:focus-visible{text-decoration:underline}
      .sr-guide label{max-width:100%}
      .sr-guide output{margin:12px 0}
    `}</style>
    <header><small>KIDSCITY  /  PORODIČNI VODIČ</small><h1>Temišvar sa decom</h1>
      <p>Prvi put u Temišvaru? Izaberite plan prema vremenu koje imate do povratka. U Rumuniji je jedan sat više nego u Srbiji.</p>
      <nav className="shortcuts" aria-label="Izaberite izlet">{[["plan","🚌 2, 4 ili 6 sati"],["dogadjaji","📅 Događaji"],["sezona","✨ Sezona"],["kisa","☔ Kad pada kiša"],["kupovina","🛍️ Kupovina"],["podeli","❤️ Podeli"],["gratis","🌳 Besplatno"],["izlet-3","🎈 Igraonice"],["izlet-2","🎨 Muzej"],["rucak","🍽️ Restorani"],["voda","🏊 Amazonia · porodične karte"],["novac","💱 RON / RSD"],["parking","🅿️ Parking"]].map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav>
    </header>
    <h2 id="plan">Koliko vremena imate?</h2>
    <p>Planovi počinju u centru. Sačuvajte mesto polaska autobusa na mapi i proverite vreme povratka sa vodičem.</p>
    <section aria-label="Planovi izleta">
      <article style={{background:"#fff0d9"}}><small>2 SATA · PEŠKE</small><h3>Od Opere do šarenih fasada</h3>
        <p>Počnite na trgu Piața Victoriei kod Opere. Preko trga Piața Libertății stignite do trga Piața Unirii. Odvojite sat za šetnju, pola sata za kolače i pola sata za povratak.</p>
        <a href={stops[0][6]}>Pešačka ruta ↗</a></article>
      <article style={{background:"#def6ed"}}><small>4 SATA · IGRA I RUČAK</small><h3>Tri trga i dečji park</h3>
        <p>Posle sat vremena u centru ručajte kod trga Piața Unirii. Za ručak i igru u parku Ion Creangă planirajte po sat vremena. Preostali sat ostavite za put do parka i povratak.</p>
        <nav><a href="#rucak">Ručak</a><a href="#izlet-1">Dečji park</a></nav></article>
      <article style={{background:"#eee7ff"}}><small>6 SATI · GRAD I MUZEJ</small><h3>Centar i Iulius Town</h3>
        <p>Provedite dva sata u centru. Za ručak, projekciju u muzeju MINA i kupovinu u Iulius Town-u izdvojite tri sata. Proverite termin projekcije i ostavite sat za prevoz u oba smera.</p>
        <nav><a href="#izlet-2">MINA</a><a href="#kupovina">Iulius Town</a></nav></article>
    </section>
    <section aria-label="Ideje prema vremenu">
      <article id="sezona" style={{background:"#ffe5ed"}}>
        {day.format(new Date()) <= "2027-01-07" ? <>
          <small>DO 7. JANUARA 2027.</small><h2>Božićni vašar</h2>
          <p>Pronađite veliku jelku na trgu Piața Victoriei, pa prošetajte do klizališta u parku Parcul Central. Za nastupe proverite program za dan posete.</p>
          <nav><a href={mapFor("Parcul Central Anton Scudier")}>Park ↗</a><a href="https://www.radiotimisoara.ro/timp-liber/targul-de-craciun-de-la-timisoara-2026-program-393693.html">Program · RO ↗</a></nav>
        </> : <><h2>U ritmu godišnjih doba</h2><p>U proleće potražite prve cvetove u parku, leti šetajte uz Begej predveče, a u jesen skupljajte lišće različitih boja. Zimi se ugrejte u akvaparku.</p><nav><a href="#izlet-1">Park</a><a href="#voda">Amazonia</a></nav></>}
      </article>
      <article id="kisa" style={{background:"#e1efff"}}><small>PLAN ZA KIŠU</small><h2>Dan pod krovom</h2>
        <p>Za kratku pauzu svratite u igraonicu. Za dva sata izaberite projekciju u muzeju MINA i užinu u Iulius Town-u. Za ceo dan ponesite kupaće kostime i krenite u Amazoniju.</p>
        <nav><a href="#izlet-3">Igraonice</a><a href="#izlet-2">MINA</a><a href="#voda">Amazonia</a></nav></article>
    </section>
    <div id="dogadjaji" style={{scrollMarginTop:170,marginTop:24}}>
      <h2>Događaji za decu u Temišvaru</h2>
      <p>Vreme je lokalno (Rumunija). Proverite termin, jezik programa i ulaznice pre polaska.</p>
      <nav aria-label="Izaberite period">{[["danas","Danas"],["sutra","Sutra"],["vikend","Vikend"]].map(([key,label])=><Link key={key} href={"/sr?dan="+key+"#dogadjaji"} aria-current={period===key?"page":undefined} style={{background:period===key?"#493180":"#eee8ff",color:period===key?"white":"#392574"}}>{label}</Link>)}</nav>
      <Calendar period={period}/>
    </div>
    <h2 id="gratis">Besplatno u Temišvaru</h2>
    <p>Šetnja trgovima i igra u parku su besplatne. Za kišni dan pogledajte i muzej ili igraonice sa ulaznicama.</p>
    <section aria-label="Predlozi za porodice">
      {stops.map(([tag,name,body,place,color,label,url],i)=><article key={place} id={"izlet-"+i} style={{background:color}}>
        <small>{tag}{i<2?" · BESPLATNO":" · ULAZNICE"}</small><h2>{name}</h2><p>{body}</p>
        {i===2 && day.format(new Date())<="2026-12-31" && <div style={{background:"white",padding:14,borderRadius:14,marginBottom:12}}>
          <strong>MINA · decembar 2026.</strong>
          {day.format(new Date())<="2026-12-24" && <p>24. decembra u 11.00 i 12.40 možete pogledati porodični program „Pinokio + Božić + Skrivene priče”.</p>}
          <p>{day.format(new Date())<="2026-12-25" && "25. decembra muzej je zatvoren. "}31. decembra program je skraćen. Svi termini su po lokalnom vremenu.</p>
          <a href="https://minamuseum.com/timisoara/program/">Raspored projekcija ↗</a>
        </div>}
        <p lang="ro">📍 {locations[place][0]}, Timișoara</p>
        <nav aria-label={name}><a aria-label={"Google Maps · "+place} href={mapUrl(place)}>Mapa ↗</a>{url && <a href={url}>{label} ↗</a>}</nav>
      </article>)}
      <article id="parking" style={{background:"#f9e3ef"}}><small>ZA VOZAČE · TIMPARK</small><h2>Kako platiti parking?</h2>
        <ol style={{paddingInlineStart:20,listStyle:"decimal",lineHeight:1.6}}>
          <li>Na znaku proverite zonu i vreme naplate. Za privatne garaže važe pravila na ulazu.</li>
          <li>U aplikaciji TPark izaberite Timișoara, zonu sa znaka i registarsku oznaku vozila.</li>
          <li>Odaberite trajanje i plaćanje karticom. Proverite iznos i potvrdite plaćanje.</li>
          <li>Sačekajte potvrdu i proverite kada parking ističe. Ako potvrda izostane, pratite uputstva na znaku.</li>
        </ol><nav><a href="https://www.timpark.ro/harta/">Zone na mapi ↗</a><a href="https://www.timpark.ro/card-bancar/">Timpark · kartica ↗</a></nav></article>
    </section>
    <h2>Kupovina, ručak i porodični budžet</h2>
    <section aria-label="Praktični saveti">
      {places.map(([id,name,body,address,url,label,background])=><article id={id} key={id} style={{background}}>
        <h2>{name}</h2><p>{body}</p>
        {id==="voda" && <>
          <h3>Porodične ulaznice za ceo dan</h3>
          <p>Za dvoje odraslih i decu · samo akvapark</p>
          {day.format(new Date()) <= "2027-01-01" && <>
            <strong>Puna cena po porodici</strong>
            <ul style={{paddingInlineStart:20}}>
              <li>1 dete · 320 RON</li>
              <li>Dvoje dece · 390 RON</li>
              <li>Troje dece · 470 RON</li>
            </ul>
            <p>Proverite cenu za izabrani datum. Tokom školskog raspusta parking nije uključen u paket.</p>
            <a href="#novac">Preračunajte u dinare ↓</a>
            <div style={{background:"white",borderRadius:16,padding:14}}>
              <strong>Praznično radno vreme</strong>
              <p>24. i 31. decembra 2026. · 09–17 h<br/>25. decembra · zatvoreno<br/>1. januara 2027. · 11–21 h</p>
              <small>Lokalno vreme u Rumuniji</small>
            </div>
          </>}
          <p>Planirate kraću posetu? Porodične karte za 4 sata dostupne su samo po sniženoj tarifi. Proverite dostupnost pre polaska.</p>
        </>}
        <p lang="ro">📍 {address}, Timișoara</p>
        <nav><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address+", Timișoara, România")}>Mapa ↗</a><a href={url}>{label} ↗</a></nav>
      </article>)}
      <Rate/>
      <article id="podeli" style={{background:"#ffe4ef"}}><h2>Podelite vodič</h2><p>Pošaljite link porodici ili grupi pre polaska. Vodič se otvara u pregledaču bez registracije.</p><nav>
        <a href={"viber://forward?text="+shareText}>Viber ↗</a>
        <a href={"https://wa.me/?text="+shareText}>WhatsApp ↗</a>
      </nav><p>www.kidscityapp.ro/sr</p></article>
    </section>
    <h2>Još ideja na rumunskom</h2><nav><Link href="/evenimente">Događaji i bioskop</Link><Link href="/locuri-de-joaca">Igraonice</Link><Link href="/sanatate">Zdravstvene ustanove</Link><Link href="/">KidsCity · RO</Link></nav>
  </main>;
}