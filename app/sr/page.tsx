import type { Metadata } from "next";
import Link from "next/link";

const title = "Temišvar sa decom – vodič za porodični izlet | KidsCity";
const description = "Šta raditi sa decom u Temišvaru? Izaberite kratku šetnju, park, igraonicu ili muzej i otvorite mapu na telefonu.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/sr" },
  openGraph: { title, description, locale: "sr_RS", url: "/sr", type: "website" }
};

const stops = [
  ["01  ·  CENTAR", "Šetnja kroz tri trga", "Krenite od trga Piața Victoriei, preko Piața Libertății do Piața Unirii. Neka deca usput pronađu tri različite boje fasada. Ako žurite, ostanite na prvom trgu.", "Piața Victoriei", "#fce9d9", "Cela ruta", "https://www.google.com/maps/dir/?api=1&origin=Piața+Victoriei+Timisoara&waypoints=Piața+Libertatii+Timisoara&destination=Piața+Unirii+Timisoara&travelmode=walking"],
  ["02  ·  NAPOLJU", "Dečji park Ion Creangă", "Za predah od razgledanja i igru na otvorenom potražite Parcul Copiilor. Ulaz je na bulevaru Constantin Diaconovici Loga 43.", "Parcul Copiilor Ion Creangă", "#ddf5eb", "", ""],
  ["03  ·  IULIUS TOWN", "MINA Temišvar", "Umetnost na velikim projekcijama na parkingu UBC 0. Pre kupovine karata proverite trajanje predstave i da li odgovara uzrastu deteta.", "MINA Timișoara Iulius Town", "#ebe6ff", "Program", "https://minamuseum.com/timisoara/program/"],
  ["04  ·  IULIUS TOWN", "Energy Kids", "Ako pada kiša, spojite igru i pauzu za ručak u istom kompleksu. Za kraću posetu pogledajte cenu igre za jedan sat.", "Energy Kids Iulius Town", "#ffedc5", "Cene i radno vreme", "https://energykids.ro/locatii/timisoara-iulius-town/"],
  ["05  ·  SHOPPING CITY", "Energy Kids na jugu grada", "Ako autobus staje u Shopping City centru, ovo je igraonica na adresi Calea Șagului 100. Proverite mesto polaska pre nego što krenete u kupovinu.", "Energy Kids Shopping City", "#dceeff", "Cene i radno vreme", "https://energykids.ro/locatii/timisoara-shopping-city/"]
];
export default function SerbianGuide() {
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
      <nav aria-label="Izaberite izlet"><a href="#izlet-0">Šetnja</a><a href="#izlet-1">Park</a><a href="#izlet-2">Muzej</a><a href="#izlet-3">Igraonice</a></nav>
    </header>
    <section aria-label="Predlozi za porodice">
      {stops.map(([tag,name,body,place,color,label,url],i)=><article key={place} id={"izlet-"+i} style={{background:color}}>
        <small>{tag}</small><h2>{name}</h2><p>{body}</p>
        <nav aria-label={name}><a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place+", Timișoara, România")}>Mapa ↗</a>{url && <a href={url}>{label} ↗</a>}</nav>
      </article>)}
      <article style={{background:"#f9e3ef"}}><small>06  ·  PRE POLASKA</small><h2>Sačuvajte mesto povratka</h2><p>Označite mesto sastanka na mapi i proverite sa vodičem po kom vremenu se grupa okuplja. Ako dolazite automobilom, proverite zonu i način plaćanja parkinga.</p><nav><a href="https://www.timpark.ro/">TimPark ↗</a></nav></article>
    </section>
    <h2>Još ideja na rumunskom</h2><nav><Link href="/evenimente">Događaji i bioskop</Link><Link href="/locuri-de-joaca">Igraonice</Link><Link href="/sanatate">Zdravstvene ustanove</Link><Link href="/">KidsCity · RO</Link></nav>
  </main>;
}