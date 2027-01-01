import Link from "next/link";
export const metadata={alternates:{canonical:"/scoala/crese-gradinite"},title:"Creșe și grădinițe în Timișoara și împrejurimi | KidsCity",description:"Caută după localitate, program sau adresă. Contacte și înscrieri pentru anul școlar 2026–2027."};
const isj="https://www.isj.tm.edu.ro/public/data_files/media/gradinita2026/202605111301-Informat%CC%A6ii%20i%CC%82nscriere%20educat%CC%A6ie%20timpurie%20pe%20unita%CC%86t%CC%A6i%20de%20i%CC%82nva%CC%86t%CC%A6a%CC%86ma%CC%82nt%20pentru%20anul%20s%CC%A6colar%202026%20-%202027.pdf";
const city="https://assets.primariatm.ro/f238a5f5-6b0b-4def-bb40-8738bda29f7e";
const raw:[string,string,string,string,string,number,string,number,string,number?][]=[
["nr. 10","Timișoara","Prelungit","0256493031","",7,"str. Maniu Iuliu, nr.42",1,"Stat"],
["nr. 28","Timișoara","Prelungit","0256463742","",0,"str. Retezat, nr.1",2,"Stat",29],
["nr. 10","Timișoara","","","",0,"str. Retezat, nr.1",2,"Stat"],
["nr. 44","Timișoara","Prelungit","0256201247","",8,"str. Vulcan Iosif, nr. 1",2,"Stat"],
["nr. 13","Timișoara","Prelungit","0256220093","",7,"str. Aeroportului nr. 1",3,"Stat"],
["nr. 5","Timișoara","Normal","0256224450","",0,"str. Vlaicu Aurel, nr.5",3,"Stat",30],
["nr. 5","Timișoara","Prelungit","0256219631","",0,"str. Rudolf Walter nr. 1",3,"Stat",30],
["nr. 8","Timișoara","Prelungit","0256222444","",8,"Martir Radu Constantin, nr.23",3,"Stat"],
["nr. 2","Timișoara","Prelungit","0256290828","",0,"str. Herculane, nr.9",4,"Stat",30],
["nr. 29","Timișoara","Prelungit","0256217172","",7,"str. Mureș, nr.6",4,"Stat"],
["nr. 1","Timișoara","","0256217172","",1,"str. Mureș, nr.6",4,"Stat"],
["nr. 3","Timișoara","Prelungit","0256452948","",8,"str. Leonard Nicolae, nr.13",5,"Stat"],
["nr. 2","Timișoara","","0256452948","",1,"str. Leonard Nicolae, nr.13",5,"Stat"],
["nr. 30","Timișoara","Prelungit","0256456622","",8,"str. Vasile Lupu, nr.29A",5,"Stat"],
["nr. 4","Timișoara","","0256456622","",1,"str. Vasile Lupu, nr.29A",5,"Stat"],
["Nikolaus Lenau","Timișoara","Prelungit","0787659804","",6,"str. General E. Grigorescu, nr. 3",5,"Stat"],
["Franz Lukas","Timișoara","Prelungit","0787659804","",6,"str. Ghirlandei, nr. 2",5,"Stat"],
["nr. 11","Timișoara","Prelungit","0783100203","",7,"str. Versului, nr.2",5,"Stat"],
["nr. 12","Timișoara","Prelungit","0783100203","",7,"str. Axente Sever, nr.10",5,"Stat"],
["nr. 11","Timișoara","","0783100203","",1,"str. Versului, nr.2",5,"Stat"],
["nr. 14","Timișoara","Prelungit","0256223136","",7,"str. Al. Odobescu, nr. 56A",5,"Stat"],
["nr. 20","Timișoara","Prelungit","0256212667","",7,"str. Martir Silviu Motohon, nr.53",6,"Stat"],
["nr. 27","Timișoara","Normal","0256281877","",4,"str. Constantin Zabulica, nr.A14",6,"Stat"],
["nr. 4","Timișoara","Normal","0256214913","",4,"str. Ion Ionescu de la Brad, nr.A2",6,"Stat"],
["nr. 9 Carla Pelz","Timișoara","Prelungit","0256226010","",8,"str. Crisan, nr.21-23",6,"Stat"],
["nr. 3","Timișoara","","0256212667","",1,"str. Martir Silviu Motohon, nr.53",6,"Stat"],
["nr. 22","Timișoara","Prelungit","0256434046","",7,"str. Semenic, nr.8",6,"Stat"],
["nr. 9","Timișoara","","","",0,"str. Semenic, nr.8",6,"Stat"],
["nr. 23","Timișoara","Prelungit","0774014295","",7,"str. G. Musicescu, nr.9",6,"Stat"],
["nr. 31","Timișoara","Prelungit","0774014295","",8,"str. Platanilor, nr.2",6,"Stat"],
["nr. 5","Timișoara","","","",0,"str. G.Musicescu, nr.9",6,"Stat"],
["nr. 25","Timișoara","Prelungit","0256447709","",7,"str. Suceava, nr.13A",6,"Stat"],
["nr. 7","Timișoara","","","",0,"str. Suceava, nr.13A",6,"Stat"],
["nr. 24","Timișoara","Prelungit","0256471829","",0,"str. Măslinului, nr.7/9",6,"Stat",26],
["nr. 4","Timișoara","Prelungit","0256472443","",0,"str.C. A. Rosetti, nr.6",6,"Stat",26],
["nr. 26","Timișoara","Prelungit","0256226307","",7,"str. Teiului, nr.3",6,"Stat"],
["nr. 32","Timișoara","Prelungit","0256464406","",8,"str. C-tin Brăiloiu, nr.2",7,"Stat"],
["nr. 8","Timișoara","","","",0,"str. C-tin Brăiloiu, nr.2",7,"Stat"],
["nr. 33","Timișoara","Prelungit","0356420132","",8,"str. Martir Sebastian Iordan, nr.6",7,"Stat"],
["nr. 19","Timișoara","Prelungit","0356420132","",7,"Bd. C.D. Loga, nr. 3",7,"Stat"],
["nr. 36","Timișoara","Prelungit","0256441674","",8,"str. Teiului, nr.5",7,"Stat"],
["nr. 37","Timișoara","Prelungit","0256441674","",8,"Calea Aradului, nr.56",7,"Stat"],
["nr. 38","Timișoara","Prelungit","0256223611","",8,"Intrarea Neptun, nr.4",7,"Stat"],
["nr. 6","Timișoara","Prelungit","0256207402","",8,"str. Ismail, nr.17",7,"Stat"],
["nr. 19","Timișoara","Normal","0256222507","",4,"Str Balmuș Vasile Martir nr. 20-22",7,"Stat"],
["nr. 53","Timișoara","Prelungit","0256202798","",8,"str. Pestalozzi, nr.4",7,"Stat"],
["nr. 48","Timișoara","Prelungit","0256432014","",8,"str. Drăgășani, nr.1",7,"Stat"],
["nr. 12","Timișoara","","","",1,"str. Drăgășani, nr.1",7,"Stat"],
["nr. 16","Timișoara","Normal","","",0,"str. Renașterii, nr.4",7,"Stat"],
["nr. 16","Timișoara","Prelungit","0256433495","",7,"str. Abrud, nr.19",7,"Stat"],
["nr. 45","Timișoara","Prelungit","0256490687","",8,"str. Cornelia Sălceanu, nr.17",7,"Stat"],
["Smart Start UVT","Timișoara","Prelungit","0256592111","",0,"Piața Sfântul Petru nr. 5",8,"Stat",32],
["Notre Dame","Timișoara","Prelungit","0728273389","",6,"B-dul Regele Carol I, nr.13",8,"Privat"],
["Ladybird","Timișoara","Normal și prelungit","0256294958","",0,"str. Martir Carpin Dan, nr.19",8,"Privat",24],
["Lui Goghiță","Timișoara","Prelungit","0356100475","",6,"str. Aida, nr.16",8,"Privat"],
["Cordiana","Timișoara","Prelungit","0256456527","",0,"str. Glad, nr.27",8,"Privat",24],
["Troița","Timișoara","Prelungit","0723192729","",0,"Borza Alexandru, academician, nr.8",9,"Privat",27],
["Children Care Center","Timișoara","Prelungit","0751092192","",6,"str. Aurora, nr.6",9,"Privat"],
["Infants","Timișoara","Prelungit","0749070739","",6,"str. Basarabia, nr.4",9,"Privat"],
["Kipina","Timișoara","Prelungit","0770224435","",7,"Calea Torontalului nr.87b",10,"Privat"],
["Universul Copiilor","Timișoara","Prelungit","0721351637","",0,"Str. Gavril Muzicescu nr. 123",10,"Privat",27],
["Baby Care","Timișoara","Prelungit","0725922410","",6,"str.Tapia nr.14",10,"Privat"],
["Academia Metanoia","Timișoara","Prelungit","0726885233","",0,"Calea Torontalului nr. 40",10,"Privat",24],
["Happy Stars Place","Timișoara","Prelungit","","",0,"Calea Buziașului, nr. 11 A",10,"Privat"],
["","Chișoda","","0370500100","",1,"NICOLAE FIRU 58",0,"Stat",10],
["De Copii","Moșnița Nouă","","0746459419","cresamosnitanoua@gmail.com",1,"STR. ȘCOLII 26",0,"Stat",15],
["nr. 2","Giroc","","0370500100","",1,"Trandafirilor 57",0,"Stat",10],
["","Albina","Normal","0256393538","",1,"Str. SEBEȘ 23",0,"Stat",15],
["Amos Children Care","Dumbrăvița","Normal și prelungit","0751515567","",5,"Str. Mihai Rusu 3",0,"Privat",7],
["","Chișoda","Prelungit","0370500100","",6,"NICOLAE FIRU 58",0,"Stat",10],
["","Dumbrăvița","Prelungit","0356179305","",6,"Kos Károly 28",0,"Stat",7],
["","Ghiroda","Prelungit","0783106802","",6,"VICTORIA 52",0,"Stat",9],
["","Giarmata","Prelungit","0256369110","",7,"GARII nr.15, bl.6, LACULUI nr. 1",0,"Stat",10],
["","Giarmata-Vii","Prelungit","0783106802","",7,"Înfrățirea 82",0,"Stat",9],
["","Giroc","Prelungit","0370500100","",7,"Trandafirilor 59",0,"Stat",10],
["","Moșnița Nouă","Prelungit","0256393538","",7,"Str. ȘCOLII nr. 26, Str. SF. ANA nr. 1A",0,"Stat",15],
["","Moșnița Veche","Prelungit","0256393538","",7,"STR. BISERICII NR. 47, STR. IOAN ILIOVICI NR. 8A",0,"Stat",16],
["","Săcălaz","Prelungit","0256367111","",8,"Principala 294",0,"Stat",20],
["","Sânandrei","Prelungit","0256383506","scoalasinandrei@gmail.com",8,"Primaverii 101",0,"Stat",20],
["","Urseni","Prelungit","0256393538","",9,"STR. BISERICII 27",0,"Stat",16],
["Bergman Nature Kindergarden","Dumbrăvița","De confirmat","0744290256","",0,"NICOLAE BĂLCESCU 79",0,"Privat",7],
["Bambi","Dumbrăvița","Prelungit","0721021390","",0,"EUGEN BARBU 7",0,"Privat",7],
["Inima Culorilor","Dumbrăvița","Prelungit","0742908895","",0,"Arinului 68",0,"Privat",7],
["Smart Bees Montessori","Dumbrăvița","De confirmat","0721744111","",0,"MORICZ ZSIGMOND 19",0,"Privat",7]
];
const norm=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[.,-]/g," ").replace(/\s+/g," ").trim();
const units=raw.map(([name,town,program,tel,email,page,address,municipal,sector,network])=>({
 title:[program?"Grădinița":"Creșa",name==="De Copii"?"de copii":name].join(" ").trim(),
 town,program,tel,email,page,address,municipal,sector,network
})).sort((a,b)=>a.town.localeCompare(b.town,"ro")||a.title.localeCompare(b.title,"ro",{numeric:true}));
const towns=Array.from(new Set(units.map(u=>u.town)));
const filters=[
 ["loc","Localitate",towns],["tip","Tip",["Creșă","Grădiniță"]],["program","Program la grădiniță",["Normal","Prelungit"]],["sector","Organizare",["Stat","Privat"]]
] as const;
export default async function Directory({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){
 const params=await searchParams;
 function read(key:string){const value=params[key];return typeof value==="string"?value.trim().slice(0,90):""}
 const [loc,tip,program,sector]=filters.map(([k,,opts])=>opts.find(x=>x===read(k))||"");
 const q=read("q");
 const list=units.filter(u=>(!loc||loc===u.town)&&(!tip||(tip==="Creșă")===!u.program)&&(!program||norm(u.program).includes(norm(program)))&&(!sector||sector===(u.sector||"Neprecizat"))&&norm(q).split(" ").every(w=>norm([u.title,u.town,u.address,u.program].join(" ")).includes(w)));
 const label=(u:typeof units[number])=>[u.town,u.title,u.program].filter(Boolean).join(" · ");
 const keyOf=(u:typeof units[number])=>norm(label(u)).replace(/[^a-z0-9]+/g,"-");
 const fields=["prima","doua","treia"];
 const selected=fields.map(k=>read(k));
 const picks=selected.flatMap(k=>units.filter(u=>keyOf(u)===k));
 const valid=picks.length>=2&&new Set(picks).size===picks.length;
 const rows:[string,(u:typeof units[number])=>string][]=[
 ["Localitate",u=>u.town],["Organizare",u=>u.sector],["Program",u=>u.program||"De confirmat"],["Orar",u=>u.title.includes("Ladybird")?"08:00–12:30 sau 08:00–18:00":u.title.includes("Kipina")?"08:00–18:00":u.title.includes("Baby Care")?"07:30 până la 13, 16, 17 sau 18":"De confirmat"],
 ["Tarif lunar",u=>u.title.includes("Ladybird")?"2.200 lei scurt sau 2.600 lei prelungit, prânz separat":"De confirmat"],["Adresă",u=>u.address],["Telefon",u=>u.tel||"De confirmat"]];
 return <main className="kc-preschool">
 <style>{`
 .kc-preschool{max-width:1100px;margin:auto;padding:16px 14px 110px;color:#253047;line-height:1.45}
 .kc-preschool :is(h1,h2,h3,p){margin:6px 0}
 .kc-preschool h1{font-size:clamp(25px,4vw,36px)}
 .kc-preschool a{color:#51369d;font-weight:700;display:inline-flex;align-items:center;min-height:44px}
 .kc-preschool details,.kc-preschool form{padding:14px;background:#f1edff;border-radius:16px;margin:12px 0}
 .kc-preschool summary{cursor:pointer;font-weight:bold;color:#48328a}
 .kc-preschool form,.kc-preschool section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
 .kc-preschool :is(input,select,button){border:1px solid #b6add5;border-radius:12px;font-size:16px;padding:10px;width:100%;min-height:46px;box-sizing:border-box;background:white;color:#253047}
 .kc-preschool label{font-size:14px;font-weight:600;align-self:end}
 .kc-preschool button{background:#52379a;font-weight:bold;color:white;cursor:pointer}
 .kc-preschool section{grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr))}
 .kc-preschool article{padding:15px;border:1px solid #dedbe9;background:white;border-radius:18px;overflow-wrap:anywhere}
 .kc-preschool article small{background:#def5ee;display:inline-block;padding:4px 9px;border-radius:9px}
 .kc-preschool article a{margin-right:14px}
 .kc-preschool :focus-visible{outline:3px solid #7356bd;outline-offset:2px}
 `}</style>
 <Link href="/ghid-familie">← Ghidul familiei</Link> · <Link href="/scoala">Școală</Link>
 <h1>Creșe și grădinițe</h1>
 <p>Timișoara și împrejurimi · {units.length} de unități din {towns.length} localități</p>
 <details id="compara" open={read("compara")==="1"||selected.some(Boolean)} style={{scrollMarginTop:185}}>
 <summary>⚖️ Compară 2 sau 3 creșe și grădinițe</summary>
 <p>Alege din toate localitățile. Poți tasta numele localității după ce deschizi lista.</p>
 <form key={JSON.stringify(selected)} action="/scoala/crese-gradinite#compara" method="get" style={{padding:0}}>
 <input type="hidden" name="compara" value="1"/>
 {fields.map((f,i)=><label key={f} style={{gridColumn:"1/-1"}}>Unitatea {i+1}{i===2?" (opțional)":""}<select name={f} required={i<2} defaultValue={selected[i]}><option value="">Alege unitatea</option>{units.map(u=><option key={keyOf(u)} value={keyOf(u)}>{label(u)}</option>)}</select></label>)}
 <button type="submit">Compară</button><Link href="/scoala/crese-gradinite?compara=1#compara">Reia selecția</Link>
 </form>
 {selected.some(Boolean)&&!valid&&<p role="alert">Alege două sau trei unități diferite.</p>}
 {valid&&<><div role="region" aria-label="Comparație între unități" tabIndex={0} style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",textAlign:"left",background:"white"}}><caption>2026–2027 · Pe telefon, glisează tabelul lateral.</caption>
 <thead><tr><th scope="col">Criteriu</th>{picks.map(u=><th key={keyOf(u)} scope="col" style={{minWidth:155,padding:10}}>{label(u)}</th>)}</tr></thead>
 <tbody>{rows.map(([name,value])=><tr key={name} style={{borderTop:"1px solid #ddd"}}><th scope="row" style={{padding:8}}>{name}</th>{picks.map(u=><td key={keyOf(u)} style={{padding:10,verticalAlign:"top"}}>{name==="Telefon"&&u.tel?<a href={"tel:"+u.tel}>{u.tel}</a>:value(u)}</td>)}</tr>)}</tbody></table></div><small>„De confirmat” indică date lipsă. Verifică și costurile de masă și înscriere.</small></>}
 </details>
 <details><summary>Înscrieri, acte și calendar 2026–2027</summary>
 <p>Etapele din 2026 s-au încheiat. Cererile s-au colectat între 25 și 29 mai, apoi între 22 și 26 iunie. Ajustările au avut loc între 17 și 27 august. Pentru înscrieri în timpul anului, întreabă secretariatul dacă sunt locuri.</p>
 <p>Pregătește cererea cu opțiunile, copii ale certificatului de naștere și actelor de identitate ale părinților și documentele pentru criteriile aplicabile. Verifică adeverințele cerute în situația ta și pașii de validare.</p>
 <a href="https://www.edu.ro/inscriere_invatamant_prescolar_anteprescolar_faq">Ghidul Ministerului Educației ↗</a> · <a href="https://mh.edu.ro/images/fisiere_postate/OMEC-3707-Calendarul-inscrierii-in-educatia-timpurie-pentru-anul-scolar-2026-2027_1.pdf">Calendar oficial (PDF) ↗</a></details>
 <form key={JSON.stringify([q,loc,tip,program,sector])} method="get" action="/scoala/crese-gradinite#lista">
 <label style={{gridColumn:"1/-1"}}>Nume, număr sau stradă<input type="search" name="q" defaultValue={q} placeholder="Ex. Ladybird, 25, Suceava" maxLength={90}/></label>
 {filters.map(([k,label,opts])=><label key={k}>{label}<select name={k} defaultValue={read(k)}><option value="">Toate</option>{opts.map(o=><option key={o}>{o}</option>)}</select></label>)}
 <button type="submit">Caută</button><Link href="/scoala/crese-gradinite">Șterge filtrele</Link></form>
 <p>Programul este cel din denumirea oficială. Verifică orarul și tarifele înainte de înscriere. Unele unități au secretariat comun.</p>
 <h2 id="lista" style={{scrollMarginTop:185}}>{list.length===1?"O unitate":list.length+" unități"}</h2>
 {!list.length&&<p>Încearcă altă localitate sau elimină filtrul de program dacă alegi o creșă. <Link href="/scoala/crese-gradinite">Vezi lista completă</Link></p>}
 <section aria-label="Rezultate">{list.map(u=><article key={[u.town,u.title,u.program].join("-")}>
 <small>{u.town} · {u.sector||"Neprecizat"}</small>
 <h3>{u.title}{!u.title.includes("nr.")&&u.title.split(" ").length===1?" "+u.town:""}</h3>
 {u.program&&<p>Program {u.program.toLowerCase()}</p>}
 {u.address&&<p>{u.address}</p>}
 {u.title.includes("Ladybird")&&<p>2026–2027 · 08:00–12:30 · 2.200 lei/lună fără prânz. 08:00–18:00 · 2.600 lei/lună, prânzul se achită separat. Înscriere pentru copii noi 500 lei. <a href="https://www.gradinita-ladybird.ro/program-si-tarife">Tarife și condiții ↗</a></p>}
 {u.title.includes("Kipina")&&<p>08:00–18:00 · Activități în engleză cu sprijin în română. <a href="https://kipinakids.ro/">Program și înscrieri ↗</a></p>}
 {u.title.includes("Baby Care")&&<p>Începe la 07:30, cu plecare la 13:00, 16:00, 17:00 sau 18:00. Programul până la 13:00 include mic dejun, fructe și prânz. <a href="https://gradinitababycare.ro/program-si-tarife/">Program și mese ↗</a></p>}
 {u.title.includes("Children Care Center")&&<p><a href="https://children-care.ro/tarife/">Verifică înscrierile și lista de așteptare ↗</a> Confirmă prețul actual. Tarifele afișate sunt pentru 2025–2026.</p>}
 {u.tel&&<a href={"tel:"+u.tel}>Sună {u.tel}</a>}{u.email&&<a href={"mailto:"+u.email}>Trimite e-mail</a>}
 {u.address&&<a href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(u.address+", "+u.town+", România")}>Hartă ↗</a>}
 <div>{!!u.network&&<a href={"https://www.isj.tm.edu.ro/public/data_files/media/2026/202603251518-Retea%20scolara%20pentru%20site%202026-2027.pdf#page="+u.network}>Rețeaua ISJ (PDF)</a>}{!!u.page&&<a href={isj+"#page="+u.page}>ISJ Timiș (PDF)</a>}{!!u.municipal&&<a href={city+"#page="+u.municipal}>Rețeaua școlară (PDF)</a>}</div>
 </article>)}</section>
 <p>Selecție din documentele pentru 2026–2027, consultate la 27 decembrie 2026. Confirmă sediul, orarul, tarifele și locurile direct la unitate.</p>
 </main>
}
