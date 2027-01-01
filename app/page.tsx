import { pageSeo } from "@/lib/seo";
import { ThemeLinks } from "@/components/theme-guide";
import Link from "next/link";
import BusolaKidsCity from "@/components/busola-kidscity";
import InstallKidsCity from "@/components/install-kidscity";
import TodayEvents from "@/components/today-events";
import HomeQuickActions from "@/components/home-quick-actions";
import { bucharestDayKey } from "@/lib/catalog-search";
import { isWinterPromo, WINTER_LABEL, WINTER_PATH } from "@/lib/winter-vacation";
export const dynamic = "force-dynamic";
const categories=[["Sport și mișcare","sport-miscare"],["Artă și creativitate","arta-creativitate"],["Educație și STEM","educatie-stem"],["Muzică","muzica"],["Limbi străine","limbi-straine"],["Natură și aventură","natura-aventura"],["Petreceri și evenimente","petreceri-evenimente"],["After-school și îngrijire","after-school-ingrijire"]];
const ages=["0–3 ani","4–6 ani","7–10 ani","11–14 ani","15–18 ani","Toate vârstele"];
const places=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda"];
const mini={display:"flex",gap:8,flexWrap:"wrap" as const,marginTop:10};
export const metadata = pageSeo("/");

export default function Home(){
 return <main className="kc-home">
 {bucharestDayKey(new Date()) >= "2026-12-24" && bucharestDayKey(new Date()) <= "2026-12-26" && <section aria-label="Urare de Crăciun" style={{maxWidth:1120,margin:"10px auto",padding:"0 14px"}}><div style={{background:"#f2efff",border:"1px solid #ded5fa",borderRadius:16,padding:"14px 16px",textAlign:"center",color:"#49358c"}}><h2 style={{fontSize:22,margin:"0 0 5px",lineHeight:1.3}}>🎄 Crăciun fericit! 💜</h2><p style={{fontSize:14,margin:0,lineHeight:1.5}}>KidsCity vă dorește sărbători magice, zâmbete de copii și momente de neuitat în familie! ✨</p></div></section>}
 <HomeQuickActions/>
 <nav aria-label="Ghiduri și calendar" style={{display:"flex",gap:6,flexWrap:"wrap",maxWidth:1120,margin:"0 auto",padding:"4px 14px"}}>
 {bucharestDayKey(new Date()).startsWith("2027-01") && <Link className="kc-guide" href="/ghid-familie/ianuarie">❄️ Ianuarie cu copiii</Link>}
 {bucharestDayKey(new Date()) <= "2026-12-31" && <Link className="kc-guide" href="/revelion-2027">🎉 Revelion 2027</Link>}
 {/^\d{4}-12-(0[1-9]|1\d|2[0-6])$/.test(bucharestDayKey(new Date())) && <Link className="kc-guide" href="/atelier-de-craciun">🎄 Atelier de Crăciun</Link>}
 {isWinterPromo(bucharestDayKey(new Date())) && <Link className="kc-guide" href={WINTER_PATH} title={WINTER_LABEL}>❄️ Vacanța de iarnă</Link>}
 <Link className="kc-guide" href="/calendar-familie">📅 Calendarul familiei</Link>
 <a className="kc-guide" href="#etape">🌱 Etape de creștere</a>
 </nav>
 <style>{`.kc-home .kc-guide{display:flex;align-items:center;justify-content:center;flex:1 1 145px;text-align:center;background:#f2efff;color:#49358c;font-size:13px;font-weight:800;min-height:44px;padding:5px;border-radius:12px}.kc-home .kc-guide[href="/revelion-2027"]{background:#493180;color:#ffe295}
.kc-home .kc-guide[href="/atelier-de-craciun"]{background:#dcf4e3;color:#175337}
.kc-home .kc-guide[href="/vacanta-de-iarna"]{background:#e0efff;color:#204e82}
.kc-home .kc-guide[href="/calendar-familie"]{background:#ffead4;color:#813c10}
.kc-home .kc-guide:hover{filter:brightness(.95)}`}</style>
 <TodayEvents/>
 <div style={{maxWidth:1120,margin:"0 auto",padding:"6px 14px"}}><Link href="/scoala/calendar">Calendar școlar: vacanțe și module →</Link></div>
 <BusolaKidsCity/>
 <section id="etape" aria-labelledby="etape-title" style={{maxWidth:1120,margin:"12px auto",padding:"0 14px",scrollMarginTop:170}}>
 <div style={{background:"#f2efff",borderRadius:18,padding:16,color:"#302455"}}>
 <h2 id="etape-title" style={{fontSize:21,margin:0}}>🌱 Etape de creștere și schimbări de comportament</h2>
 <p style={{margin:"6px 0 14px",fontSize:14}}>Alege vârsta pentru a descoperi ce se schimbă, trei situații de zi cu zi și o activitate. Vârstele sunt orientative. Fiecare copil are propriul ritm.</p>
 <style>{`
 #etape .kc-stage{background:white;border-radius:14px;margin:8px 0;line-height:1.55;font-size:16px}
 #etape .kc-stage summary{cursor:pointer;padding:14px;font-weight:700;color:#392865}
 #etape .kc-stage summary span{color:#6746a4;display:inline-block;min-width:105px;margin-right:8px}
 #etape .kc-stage[open]>summary{border-bottom:1px solid #ede7fb}
 #etape .kc-body{padding:1px 16px 18px;max-width:760px;margin:auto}
 #etape .kc-body h3{font-size:17px;margin:18px 0 5px}
 #etape .kc-body p{margin:6px 0 14px}
 #etape .kc-case{border-top:1px solid #e8e2f5;padding:12px 0}
 #etape .kc-case blockquote{margin:0;padding:10px 14px;background:#f6f3ff;border-radius:10px;color:#473078}
 #etape .kc-body a{color:#52368b;text-decoration:underline;font-size:14px}
 @media(max-width:600px){#etape .kc-stage summary span{width:80%;font-size:14px}#etape .kc-body{padding:1px 13px 15px}}
 `}</style>
 {[
  {
    "age": "0–5 luni",
    "title": "Primele semnale și nevoia de liniște",
    "why": "În primele luni, privirea, mișcările și plânsul sunt feluri de a comunica. Un bebeluș poate căuta vocea ta și, câteva clipe mai târziu, să aibă nevoie de liniște. Urmărește ce se întâmplă înainte de plâns.",
    "cases": [
      [
        "Întoarce capul în timpul jocului",
        "Poate avea nevoie de o pauză. Oprește puțin jocul și așteaptă să îți caute din nou privirea.",
        "Facem o pauză. Sunt aici."
      ],
      [
        "Plânge mai ales seara",
        "Verifică dacă îi este foame, are scutecul ud sau pare obosit. Redu zgomotul și încearcă să îl legeni ușor în brațe.",
        "Sunt aici, te țin aproape."
      ],
      [
        "Se agită când vin musafiri",
        "Mai multe voci deodată pot fi obositoare. Mergeți într-un loc liniștit și lasă-l să privească de la tine din brațe.",
        "Stăm puțin aici împreună."
      ]
    ],
    "play": "Imită un sunet pe care îl face și așteaptă un răspuns. O privire sau un zâmbet pot fi rândul lui.",
    "avoid": "Evită să schimbi rapid cântecul, jucăria și poziția. Dă-i timp să reacționeze.",
    "label": "NHS · Cum liniștești un bebeluș",
    "url": "https://www.nhs.uk/baby/caring-for-a-newborn/soothing-a-crying-baby/"
  },
  {
    "age": "6–11 luni",
    "title": "Explorarea și primele despărțiri",
    "why": "Pe măsură ce recunoaște mai bine oamenii apropiați, bebelușul poate protesta când te îndepărtezi. Poate explora curios o jucărie și totuși să te caute imediat cu privirea într-un loc nou.",
    "cases": [
      [
        "Plânge când ies din cameră",
        "Despărțirile pot fi dificile. Anunță plecările scurte și repetă același salut la întoarcere.",
        "Mă duc să iau prosopul și mă întorc."
      ],
      [
        "Plânge la bunici",
        "Petreceți câteva minute toți împreună. Lasă bunicul să intre în joc înainte de a încerca o despărțire scurtă.",
        "Uite, bunicul rostogolește mingea spre noi."
      ],
      [
        "Se întoarce când cineva îl ia în brațe",
        "Roagă persoana să îi vorbească de la o mică distanță. Lasă copilul să se apropie în ritmul lui.",
        "Poți să stai la mine cât ne salutăm."
      ]
    ],
    "play": "Jucați „Cucu-bau”. Ascunde-ți fața după palme, reapari și așteaptă reacția copilului înainte să repeți.",
    "avoid": "Evită să dispari pe furiș. Un salut scurt și familiar îl ajută să recunoască momentul despărțirii.",
    "label": "NHS · Anxietatea de separare",
    "url": "https://www.nhs.uk/baby/babys-development/behaviour/separation-anxiety/"
  },
  {
    "age": "1 an",
    "title": "Primii pași spre autonomie",
    "why": "Între 12 și 23 de luni, copilul poate ști foarte bine ce vrea înainte de a putea spune în cuvinte. Gesturile, imitația și încercările repetate îl ajută să participe la ce faci tu. Frustrarea apare ușor când mâinile încă nu îl ascultă.",
    "cases": [
      [
        "Vrea să facă totul singur",
        "Lasă-i o parte simplă dintr-o sarcină. La îmbrăcat, ține mâneca deschisă și dă-i timp să încerce.",
        "Eu țin bluza. Tu bagi mânuța?"
      ],
      [
        "Țipă și arată spre raft",
        "Urmărește direcția gestului și numește două obiecte. Acceptă și un răspuns prin privire sau arătat cu degetul.",
        "Vrei cartea sau mingea?"
      ],
      [
        "Aruncă lingura când nu reușește",
        "Observă dacă mai vrea să mănânce. Dacă da, arată-i lent cum să încarce lingura și lasă-l să încerce.",
        "Te ajut să iei puțin, apoi încerci tu."
      ]
    ],
    "play": "Puneți pe rând șosete într-un coș. Spune „înăuntru” și „afară” în timp ce vă jucați.",
    "avoid": "Evită să îi ceri să pronunțe corect un cuvânt înainte să îi răspunzi.",
    "label": "NHS · Frustrarea și primele crize",
    "url": "https://www.nhs.uk/baby/babys-development/behaviour/temper-tantrums/"
  },
  {
    "age": "2–3 ani",
    "title": "Emoții puternice și limite",
    "why": "Copilul poate cere să aleagă singur, dar încă are nevoie de ajutor ca să aștepte sau să se oprească. Foamea, oboseala și trecerile bruște între activități pot face un refuz mai greu de suportat.",
    "cases": [
      [
        "Refuză să plece din parc",
        "Trecerea de la joacă la plecare poate fi grea. Anunță ultima tură și oferă două moduri de a pleca.",
        "Mai cobori o dată pe tobogan, apoi plecăm. Mergem ca ursul sau sărim ca iepurașul?"
      ],
      [
        "Lovește când i se ia jucăria",
        "Oprește lovitura și creează spațiu între copii. După ce se liniștește, exersați o cerere scurtă.",
        "Ești supărat. Nu te las să lovești. Poți spune „Mai vreau o tură”."
      ],
      [
        "Se trântește pe jos în magazin",
        "Rămâi aproape, mutați-vă într-un loc sigur și păstrează limita în câteva cuvinte. Discutați după ce trece plânsul.",
        "Îți dorești mult mașinuța. Azi nu o cumpărăm. Stau aici cu tine."
      ]
    ],
    "play": "Jucați „Stop și pornim”. Dansați pe rând și opriți-vă când celălalt spune „stop”.",
    "avoid": "Evită explicațiile lungi în mijlocul crizei și promisiunile pe care nu le poți respecta.",
    "label": "NHS · Crize de furie",
    "url": "https://www.nhs.uk/baby/babys-development/behaviour/temper-tantrums/"
  },
  {
    "age": "4–5 ani",
    "title": "Imaginație, frici și joc în grup",
    "why": "Copilul inventează povești și încearcă roluri noi. Aceeași imaginație poate face o umbră înfricoșătoare. În jocul cu alți copii, încă exersează cum să accepte și ideile lor.",
    "cases": [
      [
        "Se teme de întuneric",
        "Întreabă ce îl sperie și explorați împreună camera la lumină. Alegeți un ritual scurt de seară.",
        "Văd că umbra te sperie. Aprindem lumina să vedem de unde vine?"
      ],
      [
        "Ezită să intre într-un grup",
        "Priviți mai întâi jocul de aproape. Exersați împreună o întrebare simplă, apoi lasă-i timp să o folosească.",
        "Ai putea să întrebi „Pot să construiesc și eu un pod?”"
      ],
      [
        "Se supără când pierde",
        "Recunoaște dezamăgirea și arată cum reacționezi tu când pierzi. Încercați o rundă scurtă când e pregătit.",
        "Și eu aș fi vrut să câștig. Facem o pauză sau mai încercăm?"
      ]
    ],
    "play": "Inventați o poveste cu un ursuleț care se teme de o umbră. Lasă copilul să aleagă primul pas curajos al ursulețului.",
    "avoid": "Evită să râzi de frică sau să forțezi copilul să o înfrunte dintr-odată.",
    "label": "Raising Children Network · Frici și anxietate",
    "url": "https://raisingchildren.net.au/for-professionals/mental-health-resources/depression-anxiety-stress-0-18-years/anxiety-and-stress/anxiety-in-children"
  },
  {
    "age": "6–8 ani",
    "title": "Școala și încrederea în sine",
    "why": "La începutul școlii, copilul se poate compara mai des cu colegii. Un „nu pot” poate însemna că nu știe de unde să înceapă, că este obosit sau că îi e teamă să greșească. Întreabă ce parte i se pare grea înainte să intervii.",
    "cases": [
      [
        "Renunță când greșește",
        "Împarte activitatea în pași mici. Arată-i ce a reușit deja și lasă-l să aleagă unde are nevoie de ajutor.",
        "Ai găsit piesele de pe margine. Căutăm împreună un colț?"
      ],
      [
        "Șterge fiecare literă până rupe foaia",
        "Stabiliți împreună ce înseamnă o temă terminată. Alegeți o singură literă pe care vrea să o mai exerseze pe ciornă.",
        "Pot să citesc ce ai scris. Care literă ți-a ieșit cum ai vrut?"
      ],
      [
        "Spune că toți citesc mai bine",
        "Alegeți un text scurt pe care îl știe. Citiți alternativ și observă un progres concret față de ultima încercare.",
        "Azi ai citit singur cuvântul la care ieri ne-am oprit. Cum ai făcut?"
      ]
    ],
    "play": "La cină, fiecare povestește o greșeală și ce a încercat după aceea. Începe tu cu un exemplu mic din ziua ta.",
    "avoid": "Evită comparațiile cu frații și corectarea fiecărui detaliu. Lasă-i o ocazie să își verifice singur munca.",
    "label": "Academia Americană de Pediatrie · Perfecționism",
    "url": "https://www.healthychildren.org/English/ages-stages/young-adult/Pages/What-Fuels-Perfectionism.aspx"
  },
  {
    "age": "9–11 ani",
    "title": "Prietenii și apartenența la grup",
    "why": "În anii de școală, felul în care copilul se simte primit în grup poate conta mult. Ascultă ce s-a întâmplat, cât de des se repetă și dacă poate cere ajutor. O ceartă între prieteni și intimidarea repetată cer răspunsuri diferite.",
    "cases": [
      [
        "Se simte exclus din grup",
        "Ascultă ce s-a întâmplat înainte să propui soluții. Dacă situația se repetă la școală, discutați și cu cadrul didactic.",
        "Cum a fost pentru tine în pauză? Vrei să te ascult sau să căutăm împreună o idee pentru mâine?"
      ],
      [
        "Primește mesaje umilitoare",
        "Păstrați mesajele fără să le redistribuiți. Ajută-l să blocheze și să raporteze contul. Dacă sunt implicați colegi, anunță școala.",
        "Îți mulțumesc că mi-ai arătat. Nu e vina ta. Alegem împreună cui cerem ajutor."
      ],
      [
        "Îi e teamă să meargă în pauză",
        "Întreabă unde se întâmplă și cine e aproape. Dacă se simte amenințat, discută prompt cu profesorul și stabiliți un adult la care poate merge.",
        "Cine te-ar putea ajuta în curte? Vorbim azi cu acea persoană."
      ]
    ],
    "play": "Desenați o hartă a școlii. Marcați locurile în care se simte bine și persoanele cărora le poate cere sprijin.",
    "avoid": "Evită să îi spui să se descurce singur sau să răspundă cu aceeași monedă.",
    "label": "UNICEF · Cum intervii în caz de bullying",
    "url": "https://www.unicef.org/parenting/child-care/bullying"
  },
  {
    "age": "12–14 ani",
    "title": "Intimitate și comunicare",
    "why": "În primii ani ai adolescenței, dorința de intimitate poate crește chiar dacă sprijinul familiei rămâne important. Uneori momentul în care deschizi discuția contează la fel de mult ca întrebarea.",
    "cases": [
      [
        "Răspunde doar cu «bine»",
        "O conversație în timp ce faceți ceva împreună poate fi mai ușoară. Lasă-i loc să aleagă momentul.",
        "Ies la o plimbare. Vii și tu? Putem și doar să mergem."
      ],
      [
        "Se enervează când îi dau sfaturi",
        "Verifică întâi dacă ai înțeles ce l-a deranjat. Cere permisiunea înainte să propui o soluție.",
        "Pare că te-a durut ce a spus. Vrei să te ascult sau să îți spun ce aș încerca?"
      ],
      [
        "Trântește ușa după o ceartă",
        "Opriți discuția dacă ridicați vocea. Propune o oră la care să reveniți și respectă înțelegerea.",
        "Am ridicat și eu tonul. Îmi pare rău. Putem relua după cină?"
      ]
    ],
    "play": "Lasă-l să aleagă o melodie pentru drum. Întreabă ce îi place la ea și ascultă până la capăt.",
    "avoid": "Evită să transformi o confesiune într-o lecție sau să o povestești altora fără motiv.",
    "label": "UNICEF · Comunicarea cu adolescenții",
    "url": "https://www.unicef.org/parenting/child-care/11-tips-communicating-your-teen"
  },
  {
    "age": "15–18 ani",
    "title": "Independență și responsabilitate",
    "why": "Adolescentul își formează propriile valori și încearcă să decidă pentru sine. Ajută-l să cântărească opțiunile, să anticipeze consecințele și să ceară sprijin când un plan se schimbă.",
    "cases": [
      [
        "Contestă ora de întoarcere",
        "Ascultă propunerea adolescentului. Stabiliți împreună ora, transportul și cum vă anunțați dacă se schimbă planul.",
        "Cum te gândești să ajungi acasă? Hai să stabilim ce facem dacă pierzi autobuzul."
      ],
      [
        "Amână o decizie despre viitor",
        "Separați alegerea pe termen lung de un pas pe care îl poate testa săptămâna aceasta. Lasă-l să aleagă cu cine să vorbească.",
        "Ce ai vrea să afli de la cineva care lucrează deja în domeniu?"
      ],
      [
        "Nu respectă o înțelegere",
        "După ce te asiguri că este în siguranță, întreabă ce a intervenit. Stabiliți cum poate repara situația și când revedeți regula.",
        "Ce ai face diferit data viitoare? Ce ajutor ai avea nevoie să primești de la mine?"
      ]
    ],
    "play": "Oferă-i organizarea unei ieșiri în familie cu un buget stabilit. Discutați apoi ce ar păstra și ce ar schimba.",
    "avoid": "Evită să preiei imediat fiecare decizie sau să schimbi regulile în toiul unei certe.",
    "label": "CDC · Cum încurajezi independența",
    "url": "https://www.cdc.gov/parenting-teens/tips-encouraging-independence/"
  }
].map(({age,title,why,cases,play,avoid,label,url})=>(
 <details key={age} className="kc-stage">
 <summary><span>{age}</span>{title}</summary>
 <div className="kc-body">
 <h3>Ce se schimbă la această vârstă?</h3>
 <p>{why}</p>
 <h3>Cum poți răspunde</h3>
 {cases.map(([question,tip,example])=>(
 <div key={question} className="kc-case">
 <strong>{question}</strong>
 <p>{tip}</p>
 <blockquote>„{example}”</blockquote>
 </div>))}
 <h3>De încercat împreună</h3><p>{play}</p>
 <h3>Ce să eviți</h3><p>{avoid}</p>
 <a href={url} target="_blank" rel="noopener noreferrer">{label} (în engleză) ↗</a>
 </div>
 </details>))}
 <p style={{fontSize:13}}>Replicile sunt exemple create pentru KidsCity. Pentru mai multe idei, vezi <a style={{textDecoration:"underline"}} href="https://www.cdc.gov/child-development/positive-parenting-tips/index.html">ghidurile CDC pentru părinți (în engleză)</a>.</p>
 <p style={{fontSize:13,margin:"14px 0 0"}}>Dacă observi că a pierdut o abilitate pe care o avea sau te îngrijorează o schimbare, discută cu pediatrul. <a style={{textDecoration:"underline"}} href="https://www.cdc.gov/act-early/milestones/index.html">Repere CDC până la 5 ani (în engleză)</a></p>
 </div>
 </section>
 <section aria-label="Acces rapid KidsCity" style={{maxWidth:1120,margin:"0 auto",padding:"8px 14px 16px",color:"#253047"}}>
 <Link href="/evenimente-speciale" style={{display:"block",marginTop:12,padding:14,borderRadius:16,background:"#fff1e4",border:"1px solid #f1dfcf",color:"#253047",textDecoration:"none"}}><strong>🎄 Magia Crăciunului</strong><p style={{margin:"5px 0 0",fontSize:14}}>Descoperă evenimentele de sezon →</p></Link>
 </section>
 <section style={{maxWidth:1120,margin:"0 auto",padding:"0 14px 20px",color:"#253047"}}>
 <details id="categorii" style={{border:"1px solid #e5dcef",borderRadius:14,padding:14,background:"#fff",scrollMarginTop:170}}><summary style={{fontWeight:700,cursor:"pointer"}}>🔎 Explorează după categorie, vârstă sau localitate</summary><h3>Categorii</h3><div style={mini}>{categories.map(([label,slug])=><Link key={slug} className="filter-reset" href={"/activitati?category="+slug}>{label}</Link>)}</div><h3>Vârsta copilului</h3><div style={mini}>{ages.map((age,i)=><Link key={age} className="filter-reset" href={i===5?"/activitati":"/activitati?age="+encodeURIComponent(age)}>{age}</Link>)}</div><h3>Localitate</h3><div style={mini}>{places.map(place=><Link key={place} className="filter-reset" href={"/activitati?locality="+encodeURIComponent(place)}>{place}</Link>)}</div></details>
 <div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:14}}><Link className="filter-reset" href="/furnizori">Furnizori</Link><Link className="filter-reset" id="furnizori" href="/pentru-furnizori">Devino partener</Link><Link className="filter-reset" id="cum-functioneaza" href="/despre-noi">Despre noi</Link></div>
 <p style={{fontSize:13,color:"#62596e",margin:"14px 0 0"}}>KidsCity este în perioada de testare. <Link href="/despre-noi">Află mai multe despre platformă.</Link></p>
 </section>
 <ThemeLinks/>
 <InstallKidsCity/>
 </main>;
}
