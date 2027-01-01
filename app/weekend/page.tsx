import WeekendPlanner from "@/components/weekend-planner";
import Link from "next/link";
import {places} from "@/lib/weekend-places";
export const metadata={title:"Excursii de o zi din Timișoara | KidsCity"};
const roads:Record<string,[number,number]>={"Buziaș":[35,39],"Arad":[55,43],"Sânnicolau Mare":[65,56],"Jimbolia":[43,42],"Lugoj":[60,59],"Bazoșu Nou":[20,20],"Charlottenburg":[44,47],"Traian Vuia":[72,48],"Ciacova":[33,35],"Satchinez":[29,33],"Kikinda":[71,72],"Vršac":[76,73],"Szeged":[113,109],"Makó":[92,83],"Herneacova":[32,33],"Reșița":[98,101],"Gyula":[117,101],"Palić":[148,137],"Hunedoara":[168,120],"Orăștie":[175,117],"Szarvas":[163,135],"Pusztaottlaka":[0,0]};
const extra=[
{"name":"Parcul dendrologic","town":"Buziaș","country":"România","type":"Natură și aventură","age":3,"description":"Alegeți trei arbori diferiți și comparați frunzele. Puteți continua spre colonadă.","url":"https://www.visit-timis.ro/parcul-dendrologic-buzias","booking":""},
{"name":"Colonada din Buziaș","town":"Buziaș","country":"România","type":"Plimbări","age":3,"description":"Mergeți pe sub arcade și căutați modele diferite în lemn. Plimbare scurtă, ușor de legat de parc.","url":"https://visit-timis.ro/colonada-de-la-buzias","booking":""},
{"name":"Castelul Nakó","town":"Sânnicolau Mare","country":"România","type":"Castele și istorie","age":6,"description":"Priviți turnul și fațada din centru. Confirmați vizitarea interiorului înainte de drum.","url":"https://visit-timis.ro/castelul-nako?locale=ro","booking":""},
{"name":"Muzeul Presei Sever Bocu","town":"Jimbolia","country":"România","type":"Muzee și cultură","age":8,"description":"Descoperiți cum arăta un ziar vechi și inventați împreună titlul zilei.","url":"https://www.visit-timis.ro/muzeul-presei-sever-bocu","booking":""},
{"name":"Casa Memorială Petre Stoica","town":"Jimbolia","country":"România","type":"Muzee și cultură","age":8,"description":"O oprire pentru micii cititori. Întrebați când se poate vizita colecția.","url":"https://visit-timis.ro/casa-memoriala-petre-stoica","booking":""},
{"name":"Podul de Fier","town":"Lugoj","country":"România","type":"Plimbări","age":4,"description":"Numărați formele geometrice ale podului de pe promenada Timișului.","url":"https://visit-timis.ro/podul-de-fier-lugoj","booking":""},
{"name":"Muzeul de Istorie și Etnografie","town":"Lugoj","country":"România","type":"Muzee și cultură","age":6,"description":"Alegeți un obiect din trecut și căutați echivalentul său de astăzi.","url":"https://www.visit-timis.ro/muzeul-de-istorie-si-etnografie-lugoj?locale=ro","booking":""},
{"name":"Parcul dendrologic Bazoș","town":"Bazoșu Nou","country":"România","type":"Natură și aventură","age":3,"description":"Explorați aleile și comparați scoarța copacilor. Verificați accesul după ploaie.","url":"https://visit-timis.ro/parcul-dendrologic-bazos?locale=ro","booking":""},
{"name":"Ștrandul Neptun","town":"Arad","country":"România","type":"Parcuri acvatice","age":4,"description":"Pentru o zi de vară. Verificați sezonul și bazinele deschise copiilor.","url":"https://www.visitarad.ro/ro/harta-locatie/177-strandul-neptun","booking":""},
{"name":"Parcul Natural Lunca Mureșului","town":"Arad","country":"România","type":"Natură și aventură","age":6,"description":"Începeți de la centrul de vizitare Ceala. Cereți recomandări pentru o plimbare scurtă.","url":"https://www.visitarad.ro/ro/harta-locatie/137-parcul-natural-lunca-muresului","booking":""},
{"name":"Faleza Mureșului","town":"Arad","country":"România","type":"Plimbări","age":3,"description":"Faceți o plimbare pe malul râului și alegeți un pod ca punct de întoarcere.","url":"https://www.visitarad.ro/ro/traseu-turistic/450-promenada-pe-faleza-muresului","booking":""},
{"name":"Galeriile Turnul de Apă","town":"Arad","country":"România","type":"Castele și istorie","age":7,"description":"Căutați turnul pe orizontul orașului. Confirmați dacă galeriile primesc vizitatori.","url":"https://www.visitarad.ro/ro/harta-locatie/62-galeriile-turnul-de-apa","booking":""},
{"name":"Complexul Muzeal Arad","town":"Arad","country":"România","type":"Muzee și cultură","age":6,"description":"Alegeți o singură expoziție și combinați vizita cu o pauză pe faleză.","url":"https://www.visitarad.ro/ro/harta-locatie/60-complexul-muzeal-arad","booking":""},
{"name":"Gradski park","town":"Vršac","country":"Serbia","type":"Natură și aventură","age":3,"description":"O pauză la umbră în parcul orașului după trecerea frontierei.","url":"https://vojvodina.travel/en/experiences/city-park-vrsac/","booking":""},
{"name":"Gradsko jezero","town":"Vršac","country":"Serbia","type":"Natură și aventură","age":4,"description":"Plimbare pe malul lacului. Verificați local accesul sezonier.","url":"https://vojvodina.travel/en/experiences/city-lake-vrsac/","booking":""},
{"name":"Catedrala ortodoxă din Vršac","town":"Vršac","country":"Serbia","type":"Castele și istorie","age":6,"description":"Opriți-vă în centru și observați turnurile. Respectați programul slujbelor.","url":"https://vojvodina.travel/en/experiences/the-orthodox-cathedral-vrsac/","booking":""},
{"name":"Muzeul Terra","town":"Kikinda","country":"Serbia","type":"Muzee și cultură","age":6,"description":"Descoperiți sculpturile din teracotă și încercați apoi acasă propriile forme din lut.","url":"https://vojvodina.travel/en/experiences/terra-museum-kikinda/","booking":""},
{"name":"Muzeul Național Kikinda","town":"Kikinda","country":"Serbia","type":"Muzee și cultură","age":5,"description":"Căutați mamutul Kika și comparați-i dimensiunile cu ale unui elefant.","url":"https://vojvodina.travel/en/experiences/national-museum-kikinda/","booking":""},
{"name":"Grădina Botanică Szeged","town":"Szeged","country":"Ungaria","type":"Natură și aventură","age":4,"description":"Descoperiți plantele de sezon. Verificați separat accesul în sere.","url":"https://szegedtourism.hu/en/botanical-garden/","booking":""},
{"name":"Muzeul Traian Vuia","town":"Traian Vuia","country":"România","type":"Știință și descoperire","age":6,"description":"Explorați istoria zborului și încercați apoi un avion din hârtie.","url":"https://www.visit-timis.ro/muzeul-traian-vuia","booking":""},
{"name":"Staro jezero","town":"Kikinda","country":"Serbia","type":"Natură și aventură","age":4,"description":"O pauză în natură lângă lac, după vizita la muzeul din Kikinda.","url":"https://vojvodina.travel/en/experiences/old-lake-kikinda/","booking":""},
{"name":"Parcul Móra","town":"Szeged","country":"Ungaria","type":"Plimbări","age":3,"description":"Pauză în aer liber în fața muzeului, lângă Tisa.","url":"https://szegedtourism.hu/en/mora-park-2/","booking":""},
{"name":"Muzeul Móra Ferenc","town":"Szeged","country":"Ungaria","type":"Muzee și cultură","age":6,"description":"Alegeți o expoziție potrivită vârstei și continuați în parcul din față.","url":"https://szegedtourism.hu/en/mora-ferenc-museum/","booking":""},
{"name":"Centrul de vizitare al Domului","town":"Szeged","country":"Ungaria","type":"Castele și istorie","age":7,"description":"Vizitați piața Domului. Verificați separat regulile pentru urcarea în turn.","url":"https://szegedtourism.hu/en/szeged-cathedral-visitor-centre/","booking":""},
{"name":"Satul circular Charlottenburg","town":"Charlottenburg","country":"România","type":"Plimbări","age":4,"description":"Urmăriți forma satului pe hartă și faceți o plimbare pe străzile publice.","url":"https://visit-timis.ro/charlottenburg-satul-circular","booking":""},
{"name":"Muzeul Cinegetic și Silvic","town":"Charlottenburg","country":"România","type":"Muzee și cultură","age":7,"description":"Descoperiți fauna pădurii. Întrebați despre program și exponatele naturalizate înainte de vizită.","url":"https://www.visit-timis.ro/muzeul-cinegetic-si-silvic-charlottenburg-en?locale=en","booking":""},
{"name":"Cula din Ciacova","town":"Ciacova","country":"România","type":"Castele și istorie","age":6,"description":"Observați turnul medieval din exterior. Confirmați separat accesul în interior.","url":"https://www.visit-timis.ro/cula-din-ciacova","booking":""},
{"name":"Mlaștinile Satchinez","town":"Satchinez","country":"România","type":"Natură și aventură","age":7,"description":"Luați binoclul pentru observarea păsărilor și verificați traseele permise în rezervație.","url":"https://visit-timis.ro/mlastinile-satchinez-delta-banatului","booking":""}
];
const norm=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const tickets:Record<string,string>={
 "Zoo Szeged":"6.300 Ft adult · 4.100 Ft copil de 3–14 ani",
 "Zoo Palić":"600 RSD adult · 500 RSD copil de 5–15 ani",
 "Castelul Corvinilor":"2026 · 55 lei adult · 15 lei elev cu carnet vizat",
 "Muzeul Satului Bănățean":"20 lei adult · gratuit pentru elevi și preșcolari, exceptând eventualele evenimente speciale"
};
const all=[...extra,...places.map(p=>({...p,age:p.type.includes("Castele")||p.type.includes("Știință")?6:3}))].map(p=>{
 const [km,min]=roads[p.town]||[0,0];
 return {...p,km,min,price:tickets[p.name]||(p.type==="Plimbări"?"Plimbare în spațiu public, fără bilet":"Verifică tariful la destinație")};
}).sort((a,b)=>(a.min||999)-(b.min||999));
const options=[["country","Țară",["România","Serbia","Ungaria"]],["type","Experiență",Array.from(new Set(all.map(p=>p.type))).sort()],["time","Durata drumului",["60","90","120"]],["km","Distanță pe sens",["25","50","75","100"]],["age","Vârsta copilului",["3","4","5","6","7","8"]]] as const;
export default async function WeekendPage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 const q=typeof params.q==="string"?params.q.slice(0,80):"";
 const [country,type,time,km,age]=options.map(([key,,values])=>values.find(v=>v===params[key])||"");
 const words=norm(q).split(/\s+/).filter(w=>!["excursii","familie","weekend","de","o","zi"].includes(w));
 const list=all.filter(p=>(!km||p.km>0&&p.km<=Number(km))&&(!country||country===p.country)&&(!type||type===p.type)&&(!time||p.min>0&&p.min<=Number(time))&&(!age||p.age<=Number(age))&&words.every(w=>norm([p.name,p.town,p.country,p.type,p.description].join(" ")).includes(w)));
 return <main className="kc-trips">
 <style>{`
 .kc-trips{max-width:1120px;padding:14px 14px 110px;margin:auto;color:#223448;line-height:1.45}
 .kc-trips header{background:#ddf4e9;border-radius:22px;padding:18px}
 .kc-trips :is(h1,h2,h3,p){margin:7px 0}
 .kc-trips h1{font-size:clamp(26px,4vw,36px)}
 .kc-trips a{display:inline-flex;align-items:center;color:#51349b;font-weight:700;min-height:44px;margin-right:12px}
 .kc-trips form,.kc-trips section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0}
 .kc-trips section{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
 .kc-trips :is(input,select,button){padding:10px;font-size:16px;box-sizing:border-box;width:100%;min-height:46px;background:white;border-radius:12px;border:1px solid #afa6c9}
 .kc-trips label{align-self:end;font-weight:600}
 .kc-trips button{background:#53349b;color:white;cursor:pointer}
 .kc-trips article{border:1px solid #dedbe9;border-radius:18px;background:white;padding:16px;overflow-wrap:anywhere}
 .kc-trips article small{color:#215841;background:#e1f6eb;display:inline-block;padding:6px;border-radius:8px}
 .kc-trips :focus-visible{outline:3px solid #7550bc}
 `}</style>
 <header><span>WEEKEND ÎN FAMILIE</span><h1>Excursii din Timișoara</h1>
 <p>Alege o plimbare scurtă sau combină mai multe opriri în același oraș.</p>
 <Link href="/weekend?km=100#rezultate">Până la 100 km</Link> <Link href="/restaurante">La masă cu copiii</Link>
 <Link href="/weekend?time=60#rezultate">Sub o oră</Link>
 <Link href="/weekend?time=120#rezultate">Până la două ore</Link></header>
 <WeekendPlanner places={km?all.filter(p=>p.km>0&&p.km<=Number(km)):all}/>
 <h2>Caută în toate destinațiile</h2>
 <form key={JSON.stringify([q,country,type,time,km,age])} method="get" action="/weekend#rezultate">
 <label style={{gridColumn:"1/-1"}}>Destinație sau activitate<input type="search" name="q" maxLength={80} defaultValue={q} placeholder="Buziaș, safari, muzeu…"/></label>
 {options.map(([key,label,values])=><label key={key}>{label}<select name={key} defaultValue={values.find(v=>v===params[key])||""}><option value="">Toate</option>{values.map(v=><option key={v} value={v}>{key==="km"?"Max. "+v+" km":key==="time"?"Max. "+v+" min":key==="age"?v+(v==="8"?"+":"")+" ani":v}</option>)}</select></label>)}
 <button type="submit">Caută</button><Link href="/weekend">Șterge filtrele</Link></form>
 <details><summary>Despre drum, vârstă și costuri</summary><p>Estimări rutiere Rome2Rio până în localitate, pe sens, fără pauze sau așteptare la frontieră. Locurile fără estimare apar doar fără filtre de timp sau distanță. Vârstele sunt sugestii KidsCity. Verifică regulile de acces, programul, tarifele, facilitățile și documentele de călătorie înainte de plecare. Transportul și masa se calculează separat.</p></details>
 <h2 id="rezultate" style={{scrollMarginTop:185}}>{km?"Până la "+km+" km pe sens · ":""}{list.length===1?"O destinație":list.length+" destinații"} · {new Set(list.map(p=>p.town)).size} {new Set(list.map(p=>p.town)).size===1?"localitate":"localități"}</h2>
 {!list.length&&<p>Încearcă altă combinație. <Link href="/weekend">Vezi toate destinațiile</Link></p>}
 <section aria-label="Excursii">{list.map(p=><article key={p.name}>
 <small>{p.country} · {p.town} · {p.age}+ ani</small>
 <h3>{p.name}</h3>
 <strong>{p.min?"≈ "+p.km+" km · "+p.min+" min pe sens":p.town==="Timișoara"?"În oraș":"Verifică durata pe hartă"}</strong>
 <p>{p.description}</p><p>{p.price}</p>
 <a href={"https://www.google.com/maps/dir/?api=1&origin=Timișoara,România&destination="+encodeURIComponent(p.name.split(" – ")[0]+", "+p.town+", "+p.country)+"&travelmode=driving"} target="_blank" rel="noopener noreferrer">Traseu ↗</a>
 <a href={p.url} target="_blank" rel="noopener noreferrer">Detalii ↗</a>
 <a href={"https://www.google.com/search?tbm=isch&q="+encodeURIComponent(p.name+" "+p.town)} target="_blank" rel="noopener noreferrer">Fotografii ↗</a>
 {p.booking&&<a href={p.booking} target="_blank" rel="noopener noreferrer">Rezervare ↗</a>}
 </article>)}</section>
 <a href="mailto:contact@kidscityapp.ro?subject=Propunere%20destinatie%20Weekend">Propune o destinație →</a></main>
}