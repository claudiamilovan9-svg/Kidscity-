import Link from "next/link";
export const metadata={alternates:{canonical:"/scoala/scoli-afterschool"},description:"Explorează școli și servicii afterschool din Timișoara și împrejurimi pentru anul școlar 2026–2027.",title:"Școli și afterschool în Timișoara și împrejurimi | KidsCity"};
const network="https://www.isj.tm.edu.ro/public/data_files/media/2026/202603251518-Retea%20scolara%20pentru%20site%202026-2027.pdf";
const schools:[string,string,string,string,string,number,string][]=[
["Școala Gimnazială Dumbrăvița","Dumbrăvița","PETŐFI SÁNDOR 29","0256214274","Stat",7,"Școală gimnazială"],
["Școala Gimnazială Ghiroda","Ghiroda","Victoria 41","0783106802","Stat",9,"Școală gimnazială"],
["Școala Primară Giarmata-Vii","Giarmata-Vii","INFRĂȚIREA 82","0783106802","Stat",9,"Școală primară"],
["Școala Gimnazială Giarmata","Giarmata","PRINCIPALA 45","0256369110","Stat",10,"Școală gimnazială"],
["Liceul Teoretic \"David Voniga\" Giroc","Giroc","Trandafirilor 59","0256395771","Stat",10,"Liceu"],
["Școala Gimnazială \"Iosif Ciorogariu\" Chișoda","Chișoda","NICOLAE FIRU 65","","Stat",10,"Școală gimnazială"],
["Școala Gimnazială Moșnița Nouă","Moșnița Nouă","Str. Școlii 37","0256393538","Stat",15,"Școală gimnazială"],
["Școala Primară Moșnița Veche","Moșnița Veche","STR. BISERICII 56","0256313062","Stat",16,"Școală primară"],
["Școala Primară Urseni","Urseni","STR. MARE 20","0256393538","Stat",16,"Școală primară"],
["Școala Gimnazială Săcălaz","Săcălaz","Principală 293","0256367111","Stat",20,"Școală gimnazială"],
["Școala Gimnazială Sânandrei","Sânandrei","Sfântul Andrei 24","0256383506","Stat",20,"Școală gimnazială"],
["Centrul Școlar Pentru Educație Incluzivă \"Constantin Pufan\" Timișoara","Timișoara","Bucegi 2","0256224401","Stat",23,"Centru special de educație incluzivă"],
["Centrul Școlar Pentru Educație Incluzivă \"Dumitru Ciumageanu\" Timișoara","Timișoara","General Ion Dragalina 2","0256492482","Stat",23,"Centru special de educație incluzivă"],
["Centrul Școlar Pentru Educație Incluzivă \"Paul Popescu Neveanu\" Timișoara","Timișoara","Titu Maiorescu 2-6","0256224663","Stat",23,"Centru special de educație incluzivă"],
["Școala Gimnazială nr. 20 Timișoara","Timișoara","Str. MARTIR CONSTANTIN RADU 23","0256222444","Stat",28,"Școală gimnazială"],
["Școala Gimnazială \"Elim\" Timișoara","Timișoara","Madgearu Virgil nr.28, Virgil Madgearu nr 30 (secundar)","0742221522","Privat",30,"Școală gimnazială"],
["Școala Gimnazială \"Casa Speranței\" Timișoara","Timișoara","STR FRAȚII BUZEȘTI 14","0256471965","Privat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 1 Timișoara","Timișoara","str.Comanesti 3","0256224454","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 4 Timișoara","Timișoara","Verne Jules 64","0256219703","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 13 Timișoara","Timișoara","str.Gavril Musicescu 14","0256218777","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 15 Timișoara","Timișoara","str.Chisodei 1","0256216024","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 16 \"Take Ionescu\" Timișoara","Timișoara","Bucureşti 11","0256292889","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 18 Timișoara","Timișoara","str. Amforei 6","0256444828","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 19 \"Avram Iancu\" Timișoara","Timișoara","B-dul Cetatii 40","0256444733","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 2 Timișoara","Timișoara","Mures 8","0256217172","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 21 \"Vicențiu Babeș\" Timișoara","Timișoara","str.Simion Bărnuțiu 9","0256208318","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 24 Timișoara","Timișoara","Brândușei 7","0748177537","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 25 Timișoara","Timișoara","Cosminului 42","0256465120","Stat",30,"Școală gimnazială"],
["Școala Gimnazială nr. 27 Timișoara","Timișoara","Aleea Gornistilor 3","0256452948","Stat",31,"Școală gimnazială"],
["Școala Gimnazială nr. 30 Timișoara","Timișoara","Aștrilor 13","0256462302","Stat",31,"Școală gimnazială"],
["Școala Gimnazială nr. 6 Timișoara","Timișoara","str.Vulturilor 89","0256456622","Stat",31,"Școală gimnazială"],
["Școala Gimnazială nr. 12 Timișoara","Timișoara","B-dul Regele Carol I 17","0256493037","Stat",31,"Școală gimnazială"],
["Școala Gimnazială nr. 7 \"Sfânta Maria\" Timișoara","Timișoara","str.Ion Ionescu de la Brad 2","0256210542","Stat",31,"Școală gimnazială"],
["Școala Primară \"Montessori Mundi\" Timișoara","Timișoara","Str. N.D. COCEA NR. 13 și MEMORANDULUI nr. 74","0733183656","Privat",31,"Școală primară"],
["Școala Primară \"Primii Pași\" Timișoara","Timișoara","Calea Martirilor 1989 100","0721129788","Privat",31,"Școală primară"]
];
const clubs=[["Kids Community","Timișoara","Nicolae Leonard 14","0725162435","BASE · 11:00–17:00. Teme, atelier creativ și engleză. În oferta 2026–2027 pachetul este 1.440 lei. Masa și gustarea costă separat 25 lei/zi. Confirmă perioada de facturare.","https://www.thekidscommunity.com/before-after-school"],["IMALO Kinderklub","Timișoara","Mircea cel Bătrân 70 A","0754073880","Transport de la școală, prânz și gustări. Sprijin la teme în română, germană și engleză. Cere tariful pentru școala copilului.","https://imalokinderklub.ro/"],["Activity","Dumbrăvița","Etolia 36","","12:00–17:00 · 1.800 lei/lună sau 12:00–18:00 · 2.100 lei/lună. Anul tarifului nu este precizat. Confirmă prețul și mesele incluse.","https://activity-education.ro/afterschool/"],["Arena Jocurilor","Timișoara","Divizia 9 Cavalerie 19","0724246585","Program 12:00–17:30 cu teme, joacă și engleză. Verifică dacă programul și tariful mai sunt valabile.","https://arena-jocurilor.ro/afterschool.html"]];
const clean=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[.,-]/g," ").trim();
export default async function Schools({searchParams}:{searchParams:Promise<{q?:string;loc?:string;tip?:string}>}){
 const params=await searchParams;
 const towns=Array.from(new Set(schools.map(x=>x[1]))).sort((a,b)=>a.localeCompare(b,"ro"));
 const types=["Afterschool",...Array.from(new Set(schools.map(x=>x[6])))];
 const town=towns.find(t=>t===params.loc)||"";
 const type=types.find(t=>t===params.tip)||"";
 const query=typeof params.q==="string"?params.q.slice(0,80).trim():"";
 const match=(name:string,place:string,desc:string,kind:string)=>(!town||town===place)&&(!type||type===kind)&&clean(query).split(/\s+/).every(w=>clean([name,place,desc,kind].join(" ")).includes(w));
 const list=schools.filter(([n,t,a,,, ,k])=>match(n,t,a,k));
 const programs=clubs.filter(([n,t,a,,d])=>match(n,t,a+" "+d,"Afterschool"));
 return <main className="kc-sch">
 <style>{`
 .kc-sch{max-width:1080px;margin:auto;padding:16px 14px 104px;color:#253047;line-height:1.45}
 .kc-sch a{color:#51369d;font-weight:700;display:inline-flex;align-items:center;min-height:44px;margin-right:14px}
 .kc-sch :is(h1,h2,h3,p){margin:8px 0}
 .kc-sch form,.kc-sch section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px}
 .kc-sch form,.kc-sch details,.kc-sch article{border-radius:18px;padding:16px;background:#fff;border:1px solid #e4dff2;overflow-wrap:anywhere}
 .kc-sch details{background:#edf6ff;margin:14px 0}
 .kc-sch summary{font-weight:bold;cursor:pointer}
 .kc-sch form{background:#f2effc;grid-template-columns:repeat(2,minmax(0,1fr));align-items:end}
 .kc-sch :is(input,select,button){padding:10px;font-size:16px;box-sizing:border-box;width:100%;min-height:46px;background:white;border-radius:12px;border:1px solid #afa6c9}
 .kc-sch button{background:#53349b;color:white;cursor:pointer}
 .kc-sch :focus-visible{outline:3px solid #7550bc;outline-offset:2px}
 `}</style>
 <Link href="/scoala">← Școală</Link><Link href="/scoala/crese-gradinite">Creșe și grădinițe</Link>
 <h1>Școli și afterschool</h1>
 <p>Timișoara și împrejurimi · Selecție pentru anul școlar 2026–2027</p>
 <details><summary>În ce circumscripție este strada mea?</summary>
 <p>Caută numele străzii în documentul localității și verifică intervalul de numere. Adresa școlii din rezultate nu stabilește arondarea.</p>
 <a href="https://www.isj.tm.edu.ro/public/data_files/media/PRIMAR2026/202603121343-TIMISOARA%20merged.pdf">Timișoara (PDF)</a><a href="https://www.isj.tm.edu.ro/public/data_files/media/PRIMAR2026/202603121335-merged%20GIROC.pdf">Giroc (PDF)</a>
 <p>Pentru clasa pregătitoare, verifică actele și calendarul din anul înscrierii. Listele pentru 2026–2027 nu indică locurile disponibile astăzi.</p>
 <a href="https://www.isj.tm.edu.ro/inscrieri/inscrierea-in-invatamantul-primar/anul-2026-2027">Cereri și liste ISJ Timiș</a><a href="https://www.edu.ro/intrebari_raspunsuri_inscriere_invatamant_primar">Ghidul Ministerului Educației</a>
 </details>
 <form key={JSON.stringify([query,town,type])} action="/scoala/scoli-afterschool#lista" method="get">
 <label style={{gridColumn:"1/-1"}}>Caută după nume, stradă sau serviciu<input type="search" name="q" maxLength={80} defaultValue={query} placeholder="Ex. Ionescu, engleză, transport"/></label>
 <label>Localitate<select name="loc" defaultValue={town}><option value="">Toate</option>{towns.map(t=><option key={t}>{t}</option>)}</select></label>
 <label>Tip<select name="tip" defaultValue={type}><option value="">Toate</option>{types.map(t=><option key={t}>{t}</option>)}</select></label>
 <button type="submit">Caută</button><Link href="/scoala/scoli-afterschool">Șterge filtrele</Link></form>
 <div id="lista" style={{scrollMarginTop:190}}>
 {!list.length&&!programs.length&&<p>Nu am găsit rezultate. Alege altă localitate sau șterge filtrele.</p>}
 {!!programs.length&&<><h2>Afterschool ({programs.length})</h2><section>{programs.map(([n,t,a,tel,d,url])=><article key={n} style={{background:"#fff6e5"}}><h3>{n}</h3><small>{t} · {a}</small><p>{d}</p>{tel&&<a href={"tel:"+tel}>Sună {tel}</a>}<a href={url}>Oferta centrului ↗</a></article>)}</section></>}
 {!!list.length&&<><h2>Unități de învățământ ({list.length})</h2><section>{list.map(([n,t,a,tel,sector,p])=><article key={n}><small>{t} · {sector}</small><h3>{n}</h3><p>{a}</p>{tel&&<a href={"tel:"+tel}>Sună {tel}</a>}<a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a+", "+t+", România")}>Hartă ↗</a><a href={network+"#page="+p}>ISJ Timiș (PDF)</a></article>)}</section></>}
 </div><p>Surse consultate la 27 decembrie 2026. Confirmă sediul și programul înainte de deplasare.</p></main>
}