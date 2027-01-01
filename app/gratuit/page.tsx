import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/gratuit");
import ActivityDirectory from "@/components/activity-directory";
import EventsCalendar from "@/components/events-calendar";
import Link from "next/link";

const walk = "https://visit-timisoara.com/ro/o-zi-in-timisoara/";
const palace = "https://palatul-copiilor-tm.ro/cercuri/";
const art = palace+"cercuri-cultural-artistice-3sHOOG";
const groups = [
  {name:"📚 La interior", note:"Verifică programul de sărbători înainte de plecare.", color:"#fff1d9", items:[
    ["Biblioteca Județeană Timiș","Împrumut gratuit · cu înscriere","La Secția pentru copii și tineret, pe Intrarea Epurelui nr. 1, alegeți o poveste și o carte despre animale. Încercați să ghiciți finalul după copertă. Secția primește și preșcolari.","https://www.bjt.ro/sectii-si-filiale/sectia-pentru-copii-si-tineret/","Program și contact"],
    ["Muzeul Național al Banatului","Copii gratuit · adulți cu bilet","La Bastionul Theresia, str. Martin Luther nr. 4, fiecare alege un obiect și inventează povestea lui. Verificați ce expoziții sunt deschise și costul atelierelor speciale.","https://mnab.ro/visit-us/","Program și tarife"]
  ]},
  {name:"🎨 Palatul Copiilor", note:"Cursurile sunt gratuite, cu înscriere. În timpul anului poți înscrie copilul doar dacă rămân locuri. Confirmă vârsta, orarul și eventualele cheltuieli pentru materiale sau echipament.",color:"#eee8ff",items:[
    ["Pictură și desen","De la 7 ani","Îi place să deseneze personaje? Întreabă ce tehnici încearcă grupa de începători.",art],
    ["Sculptură și modelaj","Preșcolari până la liceeni","Pentru copiii care preferă să construiască forme cu mâinile. Întreabă ce materiale se folosesc.",art],
    ["Teatru","7–19 ani","Jocuri de rol și improvizație pentru copiii cărora le place să inventeze povești.",art],
    ["Chitară","De la 7 ani · clasa I","Întreabă dacă se formează o grupă de începători și dacă trebuie să aduceți instrumentul.",art],
    ["Karate","De la 7 ani împliniți","Pentru coordonare și disciplină. Confirmă echipamentul înainte de prima întâlnire.",palace+"cercuri-sportive-YKcBXf/karate-lLaSw"],
    ["Orientare turistică și șah","Orientare din clasa I · Pentru șah, confirmă vârsta","Întreabă despre grupa de orientare cu hartă și busolă sau despre cea de șah.",palace+"cercuri-sportive-YKcBXf/orientare-turistica-sah-WpDTtL5U"],
    ["Electronică","Clasele II–VIII","Montaje pe plăci de test și proiecte practice.",palace+"cercuri-tehnico-aplicative-D4ZurG/electronica-Ylv5O"],
    ["Informatică","Clasele III–XII","Pentru copiii curioși cum funcționează programele. Cere o recomandare de grupă în funcție de experiență.",palace+"cercuri-tehnico-aplicative-D4ZurG/informatica-KpEY8nEBn"]
  ].map(([title,age,detail,url])=>[title,age,detail,url,"Oferta Palatului"])},
  {name:"🌿 Mișcare și plimbări",note:"Idei de joc în familie, fără animator sau rezervare. Alegeți o zi potrivită pentru mișcare și respectați programul și restricțiile locale. Închirierea echipamentelor nu este inclusă.",color:"#e0f6ea",items:[
    ["Baschet pe malul Begăi","Luați o minge la terenul de lângă baza CSS Bega. Fiecare încearcă cinci aruncări de la o distanță aleasă împreună.","https://www.primariatm.ro/2026/04/30/teren-de-baschet"],
    ["Parcul Regina Maria","Un minut de liniște. Câte sunete diferite recunoașteți? Imitați-le pe rând."],
    ["Parcul Copiilor","Copilul alege trei repere și conduce familia de la unul la altul. La întoarcere schimbați rolurile."],
    ["Parcul Rozelor","Faceți un bingo de culori. Iarna căutați nuanțe pe frunze, crengi și bănci."],
    ["Parcul Justiției","Căutați cercuri, triunghiuri și dreptunghiuri pe traseu. Cine vede primul toate cele trei forme?"],
    ["Parcul Central","Alegeți un monument și inventați o întrebare pentru personajul pe care îl vedeți."],
    ["Parcul Alpinet","Alegeți un punct de pe alee și desenați în aer, cu degetul, conturul peisajului."],
    ["Parcul Botanic","Comparați trei copaci după scoarță și forma coroanei. Care seamănă cu un evantai?"],
    ["Cu bicicleta pe malul Begăi","Cu bicicletele proprii, alegeți o porțiune scurtă de pistă și un reper pentru întoarcere."],
    ["Lunca Urbană Bega","Priviți păsările de la distanță. Comparați felul în care se mișcă și notați câte specii diferite credeți că ați văzut."]
  ].map(([title,detail,url])=>[title,"Acces liber",detail,url || walk,url ? "Detalii despre teren" : "Ghidul Visit Timișoara"])}
];

const levels = ["Toate grupele","Preșcolari","Primar","Gimnaziu","Liceu"];
function matchesLevel(title:string, level:string){
  if(level===levels[0] || title==="Sculptură și modelaj") return true;
  if(level==="Preșcolari") return false;
  return !(level==="Liceu" && title==="Electronică");
}
export default async function FreePage({searchParams}:{searchParams:Promise<{grupa?:string}>}){
  const requested=(await searchParams).grupa;
  const level=levels.find(item=>item===requested) ?? levels[0];
  return <main className="listing-page">
    <section style={{maxWidth:1120,margin:"20px auto",padding:"0 16px"}}>
      <span className="eyebrow">TIMIȘOARA ȘI ÎMPREJURIMI</span>
      <h1>Activități gratuite pentru copii</h1>
      <nav aria-label="Scurtături pentru activități gratuite" style={{display:"flex",flexWrap:"wrap",gap:8}}>
        {[["#catalog-gratuit","Filtrează după vârstă"],["#calendar-evenimente","Evenimente gratuite"],["/oferte?tip=gratuit","Intrări cu condiții"]].map(([href,label])=>
          <Link key={href} href={href} style={{padding:"12px 15px",background:"#5438a4",color:"white",borderRadius:16,fontWeight:700}}>{label}</Link>)}
      </nav>
      <h2>{groups.reduce((n,g)=>n+g.items.length,0)} de idei în Timișoara</h2>
      <p>Alege o categorie sau mergi la catalogul de mai jos pentru filtrele de vârstă și localitate.</p>
      {groups.map((group,i)=><details key={group.name} id={i===1?"palat":undefined} open={requested ? i===1 : i===0} style={{marginBottom:12,borderRadius:18,background:group.color,padding:"0 16px",color:"#252443"}}>
        <summary style={{cursor:"pointer",fontSize:18,fontWeight:800,padding:"16px 0"}}>{group.name} ({group.items.filter(([title])=>i!==1 || matchesLevel(title,level)).length})</summary>
        <p style={{marginTop:0}}>{group.note}</p>
        {i===1 && <>
          <nav aria-label="Nivel școlar la Palatul Copiilor" style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {levels.map(item=><Link key={item} href={"/gratuit?grupa="+encodeURIComponent(item)+"#palat"} aria-current={level===item?"page":undefined} style={{padding:"10px 14px",borderRadius:18,background:level===item?"#5438a4":"white",color:level===item?"white":"#5438a4",fontWeight:700}}>{item}</Link>)}
          </nav>
          <p>Filtrul este orientativ. Verifică vârsta sau clasa cerută pentru fiecare curs. <a style={{textDecoration:"underline"}} href="https://www.palatul-copiilor-tm.ro/article/inscriere-la-cercuri-pentru-anul-scolar-2026-2027-etapa-iii-02092026-18092026-doar-pentru-cercurile-unde-mai-sunt-locuri-libere-ZoNnUiZ2s">Condiții de înscriere 2026–2027</a></p>
          <p><a href="https://www.palatul-copiilor-tm.ro/" style={{textDecoration:"underline"}}>Verifică înscrierile la Palatul Copiilor</a></p></>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,285px),1fr))",gap:12,paddingBottom:16}}>
          {group.items.filter(([title])=>i!==1 || matchesLevel(title,level)).map(([title,tag,detail,url,action])=><article key={title} style={{background:"white",borderRadius:16,padding:16}}>
            <strong style={{color:"#5438a4"}}>{tag}</strong>
            <h3 style={{margin:"8px 0",fontSize:21}}>{title}</h3>
            <p style={{lineHeight:1.5}}>{detail}</p>
            <a style={{color:"#49358c",fontWeight:800,textDecoration:"underline"}} href={url}>{action} ↗</a>
          </article>)}
        </div>
      </details>)}
    </section>
    <div id="catalog-gratuit"><ActivityDirectory freeOnly/></div>
    <EventsCalendar lockedFree/>
  </main>
}
