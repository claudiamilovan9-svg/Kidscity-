import Money, { PrintGuideButton } from "./money";
import { createClient } from "@supabase/supabase-js";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Temišvar sa decom – izleti, događaji i cene | KidsCity";
const description = "Šta posetiti u Temišvaru sa decom? Porodični izleti iz Srbije, događaji po datumu, aktivnosti bez jezičke barijere, mape i cene u lejima (RON) i dinarima (RSD).";
const preview = "https://www.kidscityapp.ro/images/temisvar-sa-decom.jpg";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/sr", languages: { "sr-Latn-RS": "/sr" } },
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
  "Atelier de pictură pe ceramică cu obiecte de veselă": "Radionica oslikavanja keramičkog posuđa",
  "Aventură pe schiuri – Muntele Mic (plecare din Timișoara)": "Skijaška avantura na planini Muntele Mic (polazak iz Temišvara)",
  "Joacă indoor la Zero Gravity Center – program de Revelion": "Igra u zatvorenom u centru Zero Gravity – radno vreme za doček Nove godine",
  "Joacă indoor la Zero Gravity Center – vacanța de iarnă": "Igra u zatvorenom u centru Zero Gravity tokom zimskog raspusta",
  "Patinoar gratuit de iarnă – Moșnița Nouă": "Besplatno zimsko klizalište – Moșnița Nouă",
  "Tabăra de schi pentru preșcolari – Straja": "Škola skijanja za predškolce u kampu Straja",
  "Tabăra de schi și snowboard pentru elevi – Straja": "Kamp skijanja i snouborda za školarce – Straja",
  "Tur ghidat – Descoperă culisele Operei": "Obilazak sa vodičem – Iza kulisa Opere",
  "Zbor în tunelul de vânt – program de Revelion la Zero Gravity": "Let u vazdušnom tunelu – novogodišnje radno vreme centra Zero Gravity",
  "Atelier de caligrafie – Penița fermecată": "Radionica kaligrafije – Čarobno pero",
  "Atelier de biologie și artă – Morfogeneză": "Radionica biologije i umetnosti – Morfogeneza",
  "Giorgio de Chirico – Sensul spațiului urban": "Đorđo de Kiriko – Smisao gradskog prostora",
  "Atelier de pictură – Art Your Winter": "Radionica slikanja – Art Your Winter",
  "Bal la Savoy – operetă": "Bal u Savoju – opereta",
  "Sunt o babă comunistă": "Ja sam baba komunistkinja",
  "Atelier de croșet – Geometrie printre fire": "Radionica heklanja – Geometrija među nitima",
  "Singur acasă (Home Alone) – proiecție de film": "Sam u kući – filmska projekcija",
  "Valsuri imperiale": "Carski valceri",
  "Crăciun vs Picasso – atelier de colaj și desen cu Andrei Dinică": "Božić i Pikaso – radionica kolaža i crtanja (Andrei Dinică)",
  "Liliacul – operetă": "Slepi miš – opereta",
  "Plimbare de Anul Nou – bradul iluminat": "Novogodišnja šetnja do osvetljene jelke",
  "Frozen 2 – proiecție de film de Crăciun": "Zaleđeno kraljevstvo 2 – praznična projekcija",
  "Frozen – proiecție de film de Crăciun": "Zaleđeno kraljevstvo – božićna filmska projekcija",
  "Cinema City Iulius – program special de Anul Nou": "Cinema City Iulius – poseban novogodišnji program",
  "Enigmele și misterele Iosefinului multicultural": "Zagonetke i tajne multikulturnog naselja Iosefin",
  "Tur în atmosferă de Crăciun": "Obilazak u božićnoj atmosferi",
  "Spectacol de patinaj artistic – Delia Verman": "Predstava umetničkog klizanja – Delia Verman",
  "Giorgio de Chirico – vizită în familie la Muzeul de Artă": "Đorđo de Kiriko – porodična poseta Muzeju umetnosti",
  "Crăciunul la Missio Dei – colinde și scenetă pentru copii": "Božić u Missio Dei – božićne pesme i igrokaz za decu",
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
type RateQuote={rate:number;date:string;source:string};
type GuideEvent={locality:string;id:string;title:string;starts_at:string;ends_at:string|null;venue:string|null;source_url:string|null;ticket_url:string|null;verification_status:string;price_label:string|null;category:string|null};
const priceText=(n:number,q:RateQuote)=>n+" RON · ≈ "+Math.round(n*q.rate).toLocaleString("sr-Latn-RS")+" RSD";
const friendly=(e:GuideEvent)=>/^(Brad Carusel|Carusel tematic|Patinoar|Roată panoramică|Trenuleț|Plimbare de Crăciun|ANIMUS Arena)/i.test(e.title)||/expoziție de (artă|ilustrație)|^Picasso en visite/i.test(e.title);
const cinema=(e:GuideEvent)=>/cinema/i.test(e.category||"");
const free=(e:GuideEvent)=>/^(intrare liberă|gratuit)$/i.test((e.price_label||"").trim());
function PriceLabel({e,quote}:{e:GuideEvent;quote:RateQuote}){
 if(free(e))return <p><strong>Besplatan ulaz</strong></p>;
 if(!e.price_label)return <p><strong>Cena:</strong> proverite kod organizatora.</p>;
 const matches=[...e.price_label.matchAll(/(\d+(?:[.,]\d{1,2})?)\s*(?:lei|RON)\b/gi)];
 const amounts=[...new Set(matches.map(m=>Number(m[1].replace(",","."))))];
 return <div style={{margin:"6px 0 12px"}}><strong>Cena:</strong> {amounts.length?amounts.map(n=>priceText(n,quote)).join(" / "):"proverite kod organizatora"}<details><summary>Originalna cena i uslovi (RO)</summary><p lang="ro">{e.price_label}</p></details></div>;
}
const eventHref=(p:string,f:string)=>"/sr?dan="+encodeURIComponent(p)+"&tip="+encodeURIComponent(f)+"#dogadjaji";
async function Calendar({period,filter,quote}:{period:string;filter:string;quote:RateQuote}) {
  const now = new Date();
  const base = Date.parse(day.format(now)+"T12:00:00Z");
  const shift = (n:number)=>day.format(new Date(base+n*86400000));
  const weekday = new Date(base).getUTCDay();
  const sat = weekday===0 ? -1 : 6-weekday;
  const offset = period==="vikend" ? Math.max(0,sat) : period==="sutra" ? 1 : /^\d{4}-\d{2}-\d{2}$/.test(period) ? Math.round((Date.parse(period+"T12:00:00Z")-base)/86400000) : 0;
  const first = shift(offset), last=period==="vikend"?shift(sat+1):first;
  try {
    const db=createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co","sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r",{auth:{persistSession:false,autoRefreshToken:false}});
    const {data,error}=await db.from("kidscity_events").select("id,locality,title,starts_at,ends_at,venue,source_url,ticket_url,verification_status,category,price_label")
      .in("verification_status",["verified","pending"])
      .or(`starts_at.gte.${new Date(base+(offset-1)*86400000).toISOString()},ends_at.gt.${new Date(base+(offset-1)*86400000).toISOString()}`)
      .lt("starts_at",last+"T23:59:59Z").order("starts_at").limit(1000);
    if(error) throw error;
    const seen=new Set<string>();
    const rows=((data??[]) as GuideEvent[]).filter(e=>{
      const date=day.format(new Date(e.starts_at));
      const key=JSON.stringify([e.locality,e.title,e.starts_at,e.venue]);
      if((date<first&&(!e.ends_at||day.format(new Date(Date.parse(e.ends_at)-1))<first))||date>last||Date.parse(e.ends_at||e.starts_at)<=now.getTime()||seen.has(key))return false;
      seen.add(key);return true;
    });
    const selected=rows.filter(e=>filter==="bez-jezika"?friendly(e):filter==="bioskop"?cinema(e):filter==="besplatno"?free(e):true);
    if(!selected.length)return <article style={{background:"#fff0d6"}}><p>Za ovaj izbor trenutno nema najavljenih događaja.</p>{filter!=="sve"?<Link href={eventHref(period,"sve")}>Svi događaji →</Link>:<a href="#gratis">Besplatne aktivnosti →</a>}</article>;
    const renderEvent=(e:GuideEvent)=>{
      const translated=translations[e.title],verified=e.verification_status==="verified";
      return <article key={e.id} style={{background:verified?"#edf7ff":"#fff0d6"}}>
        <strong>{when.format(new Date(e.starts_at))}{e.ends_at&&day.format(new Date(e.starts_at))!==day.format(new Date(e.ends_at))?" – "+when.format(new Date(e.ends_at)):""}</strong>
        {!verified&&<b>Termin još nije potvrđen</b>}
        <h3>{translated||<span lang="ro">{e.title}</span>}</h3><p>{[e.locality,e.venue].filter(Boolean).join(" · ")}</p>
        {friendly(e)&&<p className="sr-event-tag">Pretežno vizuelno ili fizičko iskustvo</p>}
        {cinema(e)&&<p>Proverite jezik projekcije: „dublat” = sinhronizovano na rumunski.</p>}
        <PriceLabel e={e} quote={quote}/>
        {translated?<details><summary>Originalni naziv</summary><p lang="ro">{e.title}</p></details>:<small>Originalni naziv na rumunskom</small>}
        <nav>{e.source_url&&/^https?:\/\//i.test(e.source_url)&&<a href={e.source_url}>Detalji kod organizatora ↗</a>}
        {e.ticket_url&&e.ticket_url!==e.source_url&&/^https?:\/\//i.test(e.ticket_url)&&<a href={e.ticket_url}>Ulaznice ↗</a>}
        {e.venue&&<a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(e.venue+", Timișoara, România")}>Mapa ↗</a>}</nav>
      </article>
    };
    const sorted=[...selected].sort((a,b)=>Number(b.verification_status==="verified")-Number(a.verification_status==="verified"));
    const outside=(e:GuideEvent)=>e.locality!=="Timișoara"||/Muntele Mic/.test(e.title);
    const trips=sorted.filter(outside),city=sorted.filter(e=>!outside(e));
    const films=city.filter(cinema),other=city.filter(e=>!cinema(e));
    return <><p>{selected.length} najavljenih termina · informativni kurs od {quote.date.split("-").reverse().join(".")}. Konačne cene kod organizatora.</p>
      {other.length>0&&<section aria-label="Program">{other.map(renderEvent)}</section>}
      {films.length>0&&<details className="sr-cinema" open={filter==="bioskop"||other.length===0?true:undefined}><summary>Bioskop · {films.length} termina (otvorite raspored)</summary><section aria-label="Bioskop">{films.map(renderEvent)}</section></details>}
      {trips.length>0&&<details><summary>Van Temišvara i izleti ({trips.length})</summary><section aria-label="Van Temišvara">{trips.map(renderEvent)}</section></details>}
    </>;
  }catch{return <p>Program trenutno nije dostupan. <Link href="/evenimente">Pogledajte kalendar na rumunskom</Link></p>}
}
async function getRate():Promise<RateQuote>{
  try{
    const response=await fetch("https://api.frankfurter.dev/v2/rate/RON/RSD",{next:{revalidate:21600},signal:AbortSignal.timeout(2500)});
    if(response.ok){
      const quote=await response.json();
      const age=Date.now()-Date.parse(quote.date);
      if(quote.base==="RON"&&quote.quote==="RSD"&&Number.isFinite(quote.rate)&&quote.rate>0&&age>=0&&age<7*86400000)
        return {source:"Frankfurter",date:quote.date,rate:quote.rate};
    }
  }catch{ /* Keep the guide available without the rate service. */ }
  return {source:"Poslednji sačuvani kurs NBS",date:"2026-12-22",rate:22.0088};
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

export default async function SerbianGuide({searchParams}:{searchParams:Promise<{dan?:string;tip?:string}>}) {
  const {dan,tip}=await searchParams;
  const today=day.format(new Date()), base=Date.parse(today+"T12:00:00Z");
  const dates=Array.from({length:31},(_,i)=>day.format(new Date(base+i*86400000)));
  const period=dan==="sutra"||dan==="vikend"||(typeof dan==="string"&&dates.includes(dan))?dan:"danas";
  const filter=tip==="bez-jezika"||tip==="bioskop"||tip==="besplatno"?tip:"sve";
  const quote=await getRate();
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
      .sr-guide .sr-event-tag{background:#d7f4e3;border-radius:12px;padding:6px 10px;font-weight:700;font-size:13px;margin:0 0 10px}
      .sr-guide .sr-cinema{border:2px solid #e4d9fb;border-radius:18px;padding:12px 16px}
      .sr-guide .sr-date{display:flex;flex-wrap:wrap;gap:8px;align-items:end;margin:12px 0}
      .sr-guide .sr-date select{display:block;min-height:44px;border:1px solid #b8a9da;border-radius:12px;padding:8px;max-width:100%;font:inherit}
      .sr-guide .sr-date button{background:#493180;color:white;min-height:44px}
      .sr-guide .sr-qr{width:180px;height:180px;max-width:100%;background:white}
      @media print{
        body:has(.sr-guide) > :not(.sr-guide){display:none!important}
        body:has(.sr-guide){padding:0!important;margin:0!important;background:white!important}
        .sr-guide{padding:0!important;max-width:none!important;margin:0!important;color:black!important}
        .sr-guide > :not(#agencije){display:none!important}
        .sr-guide #agencije{display:block!important;background:white!important;border:2px solid black;padding:24px!important;color:black!important;break-inside:avoid}
        .sr-guide #agencije h2{color:black!important;font-size:28pt}
        .sr-guide #agencije .sr-qr{width:60mm;height:60mm}
        .sr-guide #agencije button,.sr-guide #agencije nav{display:none!important}
      }
    `}</style>
    <header><small>KIDSCITY  /  PORODIČNI VODIČ</small><h1>Temišvar sa decom</h1>
      <p>Prvi put u Temišvaru? Izaberite plan prema vremenu koje imate do povratka. U Rumuniji je jedan sat više nego u Srbiji.</p>
      <nav className="shortcuts" aria-label="Izaberite izlet">{[["plan","🚌 2, 4 ili 6 sati"],["dogadjaji","📅 Događaji"],["sezona","✨ Sezona"],...(today<="2027-01-07"?[["raspust","❄️ Zimski raspust"]]:[]),["mic","🧩 MIC"],["agencije","▣ QR za grupe"],["kisa","☔ Kad pada kiša"],["kupovina","🛍️ Kupovina"],["podeli","❤️ Podeli"],["gratis","🌳 Besplatno"],["izlet-3","🎈 Igraonice"],["izlet-2","🎨 Muzej"],["rucak","🍽️ Restorani"],["voda","🏊 Amazonia · porodične karte"],["novac","💱 RON / RSD"],["parking","🅿️ Parking"]].map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav>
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
      <nav aria-label="Izaberite period">{[["danas","Danas"],["sutra","Sutra"],["vikend","Vikend"]].map(([key,label])=><Link key={key} href={eventHref(key,filter)} aria-current={period===key?"page":undefined} style={{background:period===key?"#493180":"#eee8ff",color:period===key?"white":"#392574"}}>{label}</Link>)}</nav>
      <form className="sr-date" action="/sr#dogadjaji" method="get" aria-label="Izaberite datum">
        <label>Datum posete<select name="dan" defaultValue={dates.includes(period)?period:period==="sutra"?dates[1]:period==="vikend"?dates[new Date(base).getUTCDay()===0?0:6-new Date(base).getUTCDay()]:today}>
          {dates.map(d=><option key={d} value={d}>{d.split("-").reverse().join(".")}</option>)}</select></label>
        <input type="hidden" name="tip" value={filter}/><button type="submit">Prikaži datum</button>
      </form>
      <nav aria-label="Vrste događaja">{[["sve","Svi"],["bez-jezika","Bez jezičke barijere*"],["besplatno","Besplatno"],["bioskop","Bioskop"]].map(([key,label])=><Link key={key} href={eventHref(period,key)} aria-current={filter===key?"page":undefined} style={{background:filter===key?"#493180":"#eee8ff",color:filter===key?"white":"#392574"}}>{label}</Link>)}</nav>
      <p style={{fontSize:14}}>* Pretežno vizuelne i fizičke aktivnosti; jezik uputstava i pratnje proverite kod organizatora.</p>
      <Calendar period={period} filter={filter} quote={quote}/>
    </div>
    {today<="2027-01-07"&&<article id="raspust" style={{background:"#ffe9d0",marginTop:18}}>
      <h2>Zimski raspust u Temišvaru · do 7. januara</h2>
      <p><strong>Pola dana:</strong> tri trga, božićni vašar i vozić ili klizanje, ako rade. <strong>Ceo dan:</strong> dodajte MIC ili Amazoniju, uz prethodnu proveru termina.</p>
      <p>{today<="2027-01-02" && "Od 31. decembra do 2. januara očekujte izmene radnog vremena. "} Za pravoslavni Božić 7. januara takođe proverite program i rezervišite unapred.</p>
      <nav>{["2026-12-24","2026-12-25","2026-12-26","2026-12-31","2027-01-01","2027-01-02","2027-01-06","2027-01-07"].filter(d=>d>=today).map(d=><Link key={d} href={eventHref(d,"bez-jezika")}>{d.slice(8)}.{d.slice(5,7)}. →</Link>)}<a href="#mic">MIC</a><a href="#voda">Amazonia</a></nav>
    </article>}
    <h2 id="gratis">Besplatno u Temišvaru</h2>
    {today<="2027-01-07" && <article style={{background:"#e1f6ed",marginBottom:14}}>
      <h3>Nacionalni muzej umetnosti · Piața Unirii 1</h3>
      <p>Za decu i učenike ulaz je besplatan. Preuzmite ulaznice na blagajni uz odgovarajući dokument. Vođene ture se plaćaju posebno.</p>
      {today<="2027-01-06" && <strong>U sredu, 6. januara 2027, ulaz je besplatan za sve.</strong>}
      <p>Od srede do nedelje od 10 do 18 h. Poslednji ulazak u 17.15. {today<="2027-01-01" && "Muzej je zatvoren 1. januara. "}Muzej nema lift.</p>
      <nav><a href={mapFor("Muzeul Național de Artă, Piața Unirii 1")}>Mapa ↗</a><a href="https://mnart.museum/informatii/">Radno vreme i ulaznice · RO ↗</a></nav>
    </article>}
    <p>Šetnja trgovima i igra u parku su besplatne. Za kišni dan pogledajte i muzej ili igraonice sa ulaznicama.</p>
    <section aria-label="Predlozi za porodice">
      {stops.map(([tag,name,body,place,color,label,url],i)=><article key={place} id={"izlet-"+i} style={{background:color}}>
        <small>{tag}{i<2?" · BESPLATNO":" · ULAZNICE"}</small><h2>{name}</h2><p>{body}</p>
        {i===2 && day.format(new Date())<="2026-12-31" && <div style={{background:"white",padding:14,borderRadius:14,marginBottom:12}}>
          <strong>MINA · decembar 2026.</strong>
          {[
            ["31","Bogovi Olimpa i U srcu okeana","11:50"],
            ["31","Rembrant i Da Vinči","13:30"]
          ].map(([d,title,...times])=>{
            const upcoming=times.filter(t=>Date.parse("2026-12-"+d+"T"+t+":00+02:00")>Date.now());
            return upcoming.length?<p key={d+title}>{d}. decembra · {title} · {upcoming.join(" / ")}</p>:null;
          })}
          <p>31. decembra program je skraćen. Svi termini su po lokalnom vremenu.</p>
          <a href="https://minamuseum.com/timisoara/program/">Raspored projekcija ↗</a>
        </div>}
        <p lang="ro">📍 {locations[place][0]}, Timișoara</p>
        <nav aria-label={name}><a aria-label={"Google Maps · "+place} href={mapUrl(place)}>Mapa ↗</a>{url && <a href={url}>{label} ↗</a>}</nav>
      </article>)}
      <article id="mic" style={{background:"#e6f4df"}}><h2>MIC – interaktivni muzej za decu</h2>
        <p>Od 10 meseci do 12 godina. Interaktivne instalacije, senzorne aktivnosti i 3D slagalice; planirajte 60–90 minuta. Za radionice proverite jezik i rezervaciju.</p>
        <h3>Ulaznice za redovnu posetu</h3><ul style={{paddingInlineStart:20}}><li>Odrasli: {priceText(15,quote)}</li><li>Deca od 18 meseci: {priceText(35,quote)}</li><li>Deca ispod 18 meseci: besplatno</li><li>Organizovane grupe (8+): {priceText(20,quote)} po osobi</li></ul>
        <p>Za dva odrasla i dvoje dece od najmanje 18 meseci redovna poseta košta ukupno {priceText(100,quote)}.</p>
        <p>Za grupe se raspitajte najmanje tri dana unapred. Za praznike proverite aktuelno radno vreme. Informativni preračun prema kursu od {quote.date.split("-").reverse().join(".")}.</p>
        <p lang="ro">📍 Bastionul Maria Theresia, Galeria B2, Str. Hector 2</p><nav><a href={mapFor("Bastionul Maria Theresia, Galeria B2, Str. Hector 2")}>Mapa ↗</a><a href="https://mic-tm.ro/viziteaza/">Program i rezervacije ↗</a><a href="https://mic-tm.ro/faq/">Cene ↗</a></nav>
      </article>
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
        {id==="kupovina" && today<="2027-01-10" && <>
          <h3>Zimske aktivnosti do 10. januara 2027.</h3>
          <p>🚂 Vozić oko jelke u Atrijumu · {priceText(10,quote)} po detetu. Od ponedeljka do četvrtka 12–20 h, od petka do nedelje 10–21 h. Karte možete kupiti na info-pultu.</p>
          <p>⛸️ Klizalište · radnim danima 14–22 h, vikendom 12–22 h. Deca do 10 godina plaćaju {priceText(30,quote)}, odrasli {priceText(40,quote)}. Iznajmljivanje klizaljki je uključeno.</p>
          <small>Redovno radno vreme po rumunskom vremenu. Za praznike proverite izmene pre polaska.</small>
          <nav><a href="https://www.iuliustown.ro/ro/evenimente/o-aventura-de-craciun-cu-trenuletul-la-iulius-town-608">Vozić ↗</a><a href="https://iuliustown.ro/ro/evenimente/tu-dai-magie-craciunului-sarbatoreste-l-pe-patine-la-iulius-town-timisoara-7751">Klizalište ↗</a></nav>
        </>}
        {id==="voda" && <>
          <h3>Porodične ulaznice za ceo dan</h3>
          <p>Za dvoje odraslih i decu · samo akvapark</p>
          {day.format(new Date()) <= "2027-01-01" && <>
            <strong>Puna cena po porodici</strong>
            <ul style={{paddingInlineStart:20}}>
              <li>1 dete · {priceText(320,quote)}</li>
              <li>Dvoje dece · {priceText(390,quote)}</li>
              <li>Troje dece · {priceText(470,quote)}</li>
            </ul>
            <p>Proverite cenu za izabrani datum. Tokom školskog raspusta parking nije uključen u paket.</p>
            <a href="#novac">Preračunajte u dinare ↓</a>
            <div style={{background:"white",borderRadius:16,padding:14}}>
              <strong>Praznično radno vreme</strong>
              <p>{day.format(new Date())<="2026-12-31" && <>31. decembra · 09–17 h<br/></>}1. januara 2027. · 11–21 h</p>
              <small>Lokalno vreme u Rumuniji</small>
            </div>
          </>}
          <p>Planirate kraću posetu? Porodične karte za 4 sata dostupne su samo po sniženoj tarifi. Proverite dostupnost pre polaska.</p>
        </>}
        <p lang="ro">📍 {address}, Timișoara</p>
        <nav><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address+", Timișoara, România")}>Mapa ↗</a><a href={url}>{label} ↗</a></nav>
      </article>)}
      <Money {...quote}/>
      <article id="podeli" style={{background:"#ffe4ef"}}><h2>Podelite vodič</h2><p>Pošaljite link porodici ili grupi pre polaska. Vodič se otvara u pregledaču bez registracije.</p><nav>
        <a href={"viber://forward?text="+shareText}>Viber ↗</a>
        <a href={"https://wa.me/?text="+shareText}>WhatsApp ↗</a>
      </nav><p>www.kidscityapp.ro/sr</p></article>
    </section>
    <article id="agencije" style={{background:"#e9e3ff",marginTop:22}}>
      <h2>Temišvar sa decom · KidsCity</h2><p>Besplatan vodič na srpskom za porodice, izletnike i turističke grupe. Skenirajte QR kod za mape, aktuelne događaje i cene.</p>
      <svg className="sr-qr" width="180" height="180" viewBox="0 0 37 37" role="img" aria-label="QR kod za www.kidscityapp.ro/sr" shapeRendering="crispEdges"><rect width="37" height="37" fill="white"/><path fill="black" d="M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM19 4h1v1h-1zM21 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM29 4h1v1h-1zM30 4h1v1h-1zM31 4h1v1h-1zM32 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM17 5h1v1h-1zM18 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM23 5h1v1h-1zM24 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM18 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM22 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM29 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM15 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM24 9h1v1h-1zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM29 10h1v1h-1zM30 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM22 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM4 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM17 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM20 12h1v1h-1zM21 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM28 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM32 12h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM8 13h1v1h-1zM12 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM18 13h1v1h-1zM23 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM30 13h1v1h-1zM31 13h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM16 14h1v1h-1zM18 14h1v1h-1zM22 14h1v1h-1zM25 14h1v1h-1zM26 14h1v1h-1zM27 14h1v1h-1zM30 14h1v1h-1zM6 15h1v1h-1zM7 15h1v1h-1zM8 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM18 15h1v1h-1zM19 15h1v1h-1zM21 15h1v1h-1zM22 15h1v1h-1zM25 15h1v1h-1zM29 15h1v1h-1zM32 15h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM26 16h1v1h-1zM27 16h1v1h-1zM32 16h1v1h-1zM4 17h1v1h-1zM15 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM26 17h1v1h-1zM28 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM31 17h1v1h-1zM32 17h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM21 18h1v1h-1zM23 18h1v1h-1zM25 18h1v1h-1zM27 18h1v1h-1zM30 18h1v1h-1zM32 18h1v1h-1zM4 19h1v1h-1zM5 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM18 19h1v1h-1zM20 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM30 19h1v1h-1zM32 19h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM14 20h1v1h-1zM16 20h1v1h-1zM19 20h1v1h-1zM22 20h1v1h-1zM29 20h1v1h-1zM4 21h1v1h-1zM7 21h1v1h-1zM8 21h1v1h-1zM11 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM28 21h1v1h-1zM30 21h1v1h-1zM31 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM11 22h1v1h-1zM12 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM18 22h1v1h-1zM20 22h1v1h-1zM23 22h1v1h-1zM26 22h1v1h-1zM29 22h1v1h-1zM32 22h1v1h-1zM4 23h1v1h-1zM5 23h1v1h-1zM7 23h1v1h-1zM8 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM17 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM27 23h1v1h-1zM28 23h1v1h-1zM29 23h1v1h-1zM30 23h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM30 24h1v1h-1zM31 24h1v1h-1zM12 25h1v1h-1zM14 25h1v1h-1zM16 25h1v1h-1zM17 25h1v1h-1zM20 25h1v1h-1zM24 25h1v1h-1zM28 25h1v1h-1zM29 25h1v1h-1zM4 26h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM15 26h1v1h-1zM16 26h1v1h-1zM17 26h1v1h-1zM19 26h1v1h-1zM20 26h1v1h-1zM22 26h1v1h-1zM23 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM29 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM13 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM17 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM23 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM31 27h1v1h-1zM32 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM15 28h1v1h-1zM16 28h1v1h-1zM17 28h1v1h-1zM19 28h1v1h-1zM20 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM27 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM7 29h1v1h-1zM8 29h1v1h-1zM10 29h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM15 29h1v1h-1zM16 29h1v1h-1zM17 29h1v1h-1zM18 29h1v1h-1zM20 29h1v1h-1zM25 29h1v1h-1zM27 29h1v1h-1zM31 29h1v1h-1zM4 30h1v1h-1zM6 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM10 30h1v1h-1zM16 30h1v1h-1zM18 30h1v1h-1zM20 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM23 30h1v1h-1zM27 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM32 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM16 31h1v1h-1zM17 31h1v1h-1zM19 31h1v1h-1zM22 31h1v1h-1zM26 31h1v1h-1zM27 31h1v1h-1zM29 31h1v1h-1zM30 31h1v1h-1zM32 31h1v1h-1zM4 32h1v1h-1zM5 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM9 32h1v1h-1zM10 32h1v1h-1zM12 32h1v1h-1zM13 32h1v1h-1zM14 32h1v1h-1zM15 32h1v1h-1zM16 32h1v1h-1zM21 32h1v1h-1zM22 32h1v1h-1zM23 32h1v1h-1zM24 32h1v1h-1zM26 32h1v1h-1zM28 32h1v1h-1zM29 32h1v1h-1z"/></svg>
      <p><strong>www.kidscityapp.ro/sr</strong></p><nav><PrintGuideButton/><a href={"https://wa.me/?text="+shareText}>Podeli grupi ↗</a></nav>
    </article>
    <h2>Još ideja na rumunskom</h2><nav><Link href="/evenimente">Događaji i bioskop</Link><Link href="/locuri-de-joaca">Igraonice</Link><Link href="/sanatate">Zdravstvene ustanove</Link><Link href="/">KidsCity · RO</Link></nav>
  </main>;
}