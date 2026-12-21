import Link from "next/link";

export const metadata = {
  title: "Atelier de Crăciun în familie | KidsCity",
  description: "Brăduți, Moși și oameni de zăpadă de făcut cu copiii, șervețele festive și rețete pentru masa de Crăciun.",
  alternates: { canonical: "/atelier-de-craciun" }
};

const links = [
  "https://www.marthastewart.com/1534682/christmas-tree-napkin-fold",
  "https://www.lacasa.com.au/recipes/christmas-wreath/",
  "https://alittlepinchofperfect.com/paper-accordion-fold-christmas-tree-and-free-template-for-kids/",
  "https://www.firstpalette.com/craft/paper-snowflake.html",
  "https://jamilacuisine.ro/turta-dulce-glazurata-reteta-video/",
  "https://www.lalena.ro/reteta/2042/Coronita-Aperitiv-cu-foietaj-si-pesto/",
  "https://www.healthylittlefoodies.com/kiwi-christmas-tree/",
  "https://www.firstpalette.com/craft/paper-gingerbread-man-chain.html",
  "https://www.nutella.com/ro/ro/lasa-te-inspirat/retete/bradut-din-foietaj-cu-nutella",
  "https://www.firstpalette.com/printable/santa-claus.html",
  "https://www.firstpalette.com/printable/snowman.html",
"https://www.aldi.ie/recipes/christmas/sides-and-snacks/mozzarella-snowman",
"https://bubbapie.com/easy-santa-hat-appetizer/",
"https://portuguesecheese.com/blogs/recipes/how-to-make-a-christmas-tree-appetizer-with-cucumbers-and-cheese",
"https://www.organicvalley.coop/blog/diy-olive-and-cream-cheese-penguins",
"https://www.parentpro.org/content/reindeer-sandwiches",
"https://uvilunchbox.com/blogs/recipes/christmas-star-sandwich",
"https://www.rothcheese.com/recipe/dill-havarti-cucumber-sticks/",
"https://www.dudafresh.com/recipes/caprese-christmas-tree",
"https://www.wpr.org/food/reindeer-cookie-pops",
"https://www.eatsamazing.co.uk/christmas/healthy-christmas-recipes/easy-cucumber-christmas-trees-healthy-christmas-party-food-for-kids",
"https://www.cadbury.co.za/recipe/reindeer-truffles"
];
const extra: Record<string, string[]> = {
  "🎄": [
    "Stele de decupat · FirstPalette",
    "https://www.firstpalette.com/printable/stars.html"
  ],
  "🎅": [
    "Moș din palmă · Arty Crafty Kids",
    "https://www.artycraftykids.com/craft/santa-handprint-craft/"
  ],
  "⛄": [
    "Om de zăpadă 3D · Online Scout Manager",
    "https://www.onlinescoutmanager.co.uk/programme.php?action=view&id=83005"
  ],
  "❄️": [
    "Șabloane de fulgi · FirstPalette",
    "https://www.firstpalette.com/printable/snowflake.html"
  ],
  "💌": [
    "Modele de colorat · FirstPalette",
    "https://www.firstpalette.com/printable/christmas-set.html"
  ]
};
const groups = [
  ["atelier","Atelierul celor mici",[
    ["🎄","Bradul dorințelor","15 min · hârtie verde, creion, lipici","Taie trei fâșii de lungimi diferite și arată prima îndoitură.","Pliază fiecare fâșie ca un acordeon. Lipește-le pe carton, de la cea mai scurtă sus la cea mai lungă jos. Desenează în vârf o dorință.","Brad în pliuri · A Little Pinch of Perfect (EN)",2],
    ["🎅","Moșul din palma ta","10 min · hârtie albă și roșie, creioane","Trasează conturul palmei copilului și decupează-l. Pregătește un triunghi roșu.","Întoarce degetele în jos. Ele sunt barba! Lipește căciula deasupra palmei, desenează ochii și un nas roșu. Scrie anul pe spate.","Moși de colorat · FirstPalette (EN)",9],
    ["⛄","Omul de zăpadă care se topește","10 min · carton albastru, hârtie albă, carioci","Rupe o formă de băltoacă și pregătește un cerc alb pentru cap.","Lipește capul pe băltoacă. Desenează un nas de morcov și o pălărie care plutește alături. Inventează o poveste despre prima rază de soare.","Oameni de zăpadă de colorat · FirstPalette (EN)",10],
    ["❄️","Ninsoare la fereastră","15 min · hârtie albă, bandă adezivă","Îndoaie un pătrat pe diagonală de două ori. Decupează mici triunghiuri pe margini, lăsând pliurile unite.","Desenează unde vrei să apară găurelele. Deschide fulgul încet și alege-i locul la fereastră.","Fulg pas cu pas · FirstPalette (EN)",3],
    ["🧸","Hora omuleților de turtă dulce","20 min · hârtie kraft, creioane colorate","Pliază hârtia în acordeon. Decupează un omuleț cu brațele întinse până la ambele pliuri, fără a separa mâinile.","Desfă ghirlanda. Dă fiecărui omuleț un pulover diferit și numele cuiva din familie.","Model pentru ghirlandă · FirstPalette (EN)",7]
  ]],
  ["masa","Surprize pentru fiecare invitat",[
    ["🌲","Șervețelul în formă de brad","5 min · un șervețel pătrat","Împăturește în patru și așază colțurile libere spre copil. După ce ridică straturile, întoarce șervețelul și adu laturile spre mijloc.","Ridică fiecare strat pe rând, lăsând între ele un deget. După ce adultul pliază spatele, întoarce bradul și ascunde fiecare vârf sub stratul de deasupra.","Vezi pliurile · Martha Stewart (EN)",0],
    ["💌","Bilețel secret de la Moș","10 min · carton pliat, creioane","Scrie pe fiecare carton numele unui invitat și întreabă copilul ce îi place să facă împreună cu el.","Desenează în interior un cadou de timp, de exemplu o plimbare cu bunica. Pune surpriza lângă farfuria ei.","Modele cu Moș Crăciun · FirstPalette (EN)",9],
    ["🥗","Coroniță roșie, albă și verde","10 min · busuioc, mozzarella, roșii","Spală ingredientele și taie roșiile și mozzarella în bucăți potrivite vârstei. Folosiți un platou plat, fără țepușe.","Așază frunzele în cerc și alternează roșul cu albul. Lasă centrul liber ca la o coroniță.","Inspirație pentru platou · La Casa (EN)",1]
  ]],
  ["meniu","Meniu festiv în familie",[
    ["🥐","Coroniță de foietaj cu pesto","Aperitiv · foietaj, pesto","Verifică ingredientele din pesto, porționează aluatul și ocupă-te de cuptor.","Întinde pesto cu dosul unei linguri și ajută la aranjarea coroniței pe tava rece.","Rețetă cu fotografii · LaLena (RO)",5],
    ["🥝","Brăduț din fructe","10 min · kiwi, căpșuni, banană și ananas","Spală fructele și curăță-le. Taie kiwi în semicercuri și căpșunile în bucățele. Decupează o stea dintr-o felie subțire de ananas. Adaptează toate bucățile la vârsta copilului.","Pe o farfurie, așază cinci felii de kiwi la bază, apoi patru, trei, două și una. Pune o felie de banană drept trunchi, împodobește cu bucățele de căpșuni și adaugă steaua în vârf.","Model pas cu pas · Healthy Little Foodies (EN)",6],
    ["⭐","Moși și steluțe de turtă dulce","Desert · aluat, forme, glazură","Pregătește aluatul și coace figurinele. Lasă-le să se răcească înainte de decorare.","Apasă formele pe aluat. Pe biscuiții copți și reci desenează cu glazură bărbi albe și fulgi.","Rețetă video · JamilaCuisine (RO)",4],
    ["🍫","Brad cu ramuri răsucite","Alternativă dulce · foietaj, cremă de alune","Decupează cele două foi în formă de brad. După umplere taie ramurile, păstrând trunchiul întreg. Tu te ocupi de copt.","Întinde crema pe prima foaie. După ce adultul adaugă a doua foaie și taie ramurile, răsucește-le ușor.","Rețetă ilustrată · Nutella (RO)",8]
  ]],
 ["aperitive","Aperitive de poveste pentru copii",[
["☃️","Bulgărel cu fular","10 min · mozzarella, roșie, ardei, castravete, măsline, morcov","Taie două felii subțiri de mozzarella și o semilună de roșie. Pregătește o fâșie de ardei, puțin morcov ras și măsline fără sâmburi tocate fin.","Așază pe farfurie cei doi bulgări pe o bază de castravete. Adaugă căciula de roșie, fularul de ardei, ochii din măsline și nasul de morcov.","Om de zăpadă · ALDI (EN)",11],
["🧑‍🎄","Moșul cu barbă pufoasă","10 min · pâine, cremă de brânză, ardei roșu, roșie, măsline","Decupează un disc de pâine și o căciulă din ardei. Taie o bucățică de roșie și toacă fin măslinele fără sâmburi.","Pune căciula deasupra feței. Fă barba cu dosul linguriței, apoi adaugă un moț de cremă, nasul roșu și ochii.","Căciula Moșului · BubbaPie (EN)",12],
["🥒","Bradul crocant","10 min · castravete și cașcaval","Taie castravetele în semicercuri fine. Decupează o stea dintr-o felie subțire de cașcaval.","Începe cu un rând lat de ramuri. Pune cu o felie mai puțin pe fiecare rând și încheie cu steaua.","Brad din castravete · Portuguese Cheese (EN)",13],
["🐧","Pinguinul în frac","10 min · măsline negre, cremă de brânză, morcov fiert","Verifică măslinele să nu aibă sâmburi și mărunțește-le. Taie trei triunghiuri mici din morcov moale.","Desenează pe farfurie un oval de cremă. Așază măslinele pe margini pentru aripi și deasupra pentru cap. Pune ciocul și lăbuțele portocalii.","Pinguini din măsline · Organic Valley (EN)",14],
["🦌","Renul cu nas roșu","10 min · pâine integrală, cremă de brânză, roșie, măsline","Decupează două cercuri de pâine și două cornițe din resturi. Pregătește o bucățică de roșie și măsline fără sâmburi tocate fin.","Unește cercurile cu cremă de brânză și prinde cornițele între ele. Fixează ochii și nasul cu puțină cremă.","Sandvișuri ren · parentPRO (EN)",15],
["🌟","Constelația de pe farfurie","5 min · pâine, cremă de brânză, mărar","Decupează steluțe din pâine cu o formă pentru biscuiți. Spală și toacă mărarul.","Întinde crema pe fiecare stea și presară mărar. Așază stelele în forma Carului Mare.","Sandvișuri în formă de stea · UVI (EN)",16],
["🎁","Cadouri cu panglică verde","10 min · cașcaval, castravete, cremă de brânză","Pregătește pătrate subțiri de cașcaval și fâșii scurte, foarte fine, de castravete.","Așază două panglici în cruce pe fiecare pătrat. Pune la mijloc o picătură de cremă și două bucle mici de castravete.","Castravete și brânză · Roth Cheese (EN)",17],
["🍅","Bradul Caprese cu stea aurie","15 min · roșii, mozzarella, busuioc, cașcaval","Taie roșiile cherry în sferturi pe lungime, mărunțește mozzarella și decupează o stea din cașcaval. Pregătește un platou plat.","Fă un triunghi din rânduri de roșii și mozzarella, tot mai scurte spre vârf. Strecoară frunze de busuioc printre globuri și pune steaua în vârf.","Brad Caprese · Duda Fresh (EN)",18]
 ]],
 ["modele","Doi reni dulci și un brăduț acordeon",[
["🍪","Reni pe băț din biscuiți","15 min + răcire · biscuiți dubli, ciocolată, covrigei și glazură","Topește ciocolata. Prinde un băț de hârtie alimentară între biscuiți cu puțină ciocolată, lasă să se fixeze și glazurează. Pentru copiii mici lasă biscuitul pe farfurie, fără băț și fără covrigei tari.","Când glazura s-a răcorit, adaugă două jumătăți de covrig sau desenează cornițele cu glazură. Fă doi ochi albi cu puncte de ciocolată și un nas roșu.","Reni din biscuiți · WPR (EN)",19],
["🥕","Brăduțul acordeon","10 min · castravete, morcov fiert, cremă de brânză","Cu un curățător scoate panglici subțiri de castravete. Decupează din morcovul moale o stea și un trunchi.","Pe farfurie desenează cu cremă un zigzag tot mai îngust spre vârf. Așază panglica peste el, apoi pune trunchiul și steaua. Nu ai nevoie de scobitori.","Brăduți pliați · Eats Amazing (EN)",20],
["🍫","Trufe cu cornițe de ciocolată","20 min + răcire · 100 g biscuiți cu cacao, 50 g cremă de brânză, ciocolată neagră și albă, gem roșu","Păstrează câțiva biscuiți pentru bază. Amestecă restul mărunțit cu crema, modelează cupole și răcește-le. Acoperă cu ciocolată topită și lasă la răcit. Desenează cornițe cu ciocolată pe hârtie de copt și lasă-le să se întărească.","Pune fiecare cupolă pe un biscuit. Trasează dungi de ciocolată albă răcorită și adaugă ochi de ciocolată, nas de gem și cornițe. Păstrați trufele la frigider.","Trufe ren · Cadbury (EN)",21]
 ]]
] as const;

export default function Christmas() {
 return <main className="recipe-page" style={{maxWidth:1040,margin:"auto",padding:"18px 16px 140px"}}>
 <Link href="/">← Acasă</Link>
 <header style={{textAlign:"center",background:"#114940",color:"#fff8e6",padding:"28px 16px",borderRadius:26,marginTop:16}}>
 <div aria-hidden="true" style={{fontSize:48}}>🎄 🎅 ⛄</div>
 <h1 style={{color:"inherit",fontSize:"clamp(28px,5vw,48px)"}}>Atelier de Crăciun în familie</h1>
 <p style={{color:"inherit"}}>Aveți 10 minute? Puneți palma pe hârtie și transformați-o în barba lui Moș Crăciun.</p>
 <nav aria-label="Idei de Crăciun" style={{display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
 {["Brăduți și Moși","Decor la masă","Meniu festiv","Aperitive de poveste","Reni și brăduți"].map((label,i)=><a key={label} href={"#"+groups[i][0]} style={{background:"#ffedc5",color:"#60342a",padding:"11px 16px",borderRadius:32,fontWeight:800}}>{label}</a>)}
 </nav></header>
 <p>Lucrați împreună. Adultul folosește foarfeca, cuțitul și cuptorul. Verificați alergenii și adaptați bucățile la vârsta copilului. Timpii sunt orientativi.</p>
 <p style={{fontSize:14}}>Imagini ilustrative generate cu AI. Apasă pe imagine pentru a vedea modelul sau rețeta pe site-ul autorului.</p>
 {groups.map(([id,title,ideas],groupIndex)=><section key={id} id={id} style={{scrollMarginTop:260,marginTop:32}}>
 <h2 style={{color:"#164c41"}}>{title}</h2>
 {groupIndex >= 3 && <p>Modelele externe sunt pentru inspirație. În variantele KidsCity lucrăm pe farfurie, fără scobitori. Înainte de servire, adultul îndepărtează bețele, mărunțește alimentele rotunde și adaptează textura la vârsta copilului.</p>}
 <div style={{display:"grid",gap:14,gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,275px),1fr))"}}>
 {ideas.map(([icon,name,kit,adult,kid,label,url],i)=><article key={name} style={{padding:18,borderRadius:22,background:["#ecf7ef","#fff0ec","#eff5ff","#fff6de"][i%4],color:"#263345",lineHeight:1.55}}>
 <a href={links[url]} target="_blank" rel="noopener noreferrer" aria-label={"Deschide resursa pentru " + name + " în filă nouă"} style={{display:"block",margin:"-18px -18px 14px",borderRadius:"22px 22px 0 0",overflow:"hidden"}}>
 {groupIndex >= 3 ? <div style={{aspectRatio:"1",transform:"scale(1.045)",backgroundImage:"url('/atelier-de-craciun/gustari')",backgroundSize:"300% 400%",backgroundPosition:((url-11)%3*50)+"% "+(Math.floor((url-11)/3)*100/3)+"%"}}/> : <div style={{aspectRatio:"356 / 350",transform:"scale(1.035)",backgroundImage:"url('/atelier-de-craciun/galerie?v=fructe')",backgroundSize:"300% 400%",backgroundPosition:((([0,5,8][groupIndex]+i)%3)*50)+"% "+(Math.floor(([0,5,8][groupIndex]+i)/3)*100/3)+"%"}}/>}
 </a>
 <h3 style={{margin:"6px 0",fontSize:21}}><span aria-hidden="true">{icon}</span> {name}</h3>
 <div style={{marginBottom:14}}>{kit}</div>
 <details><summary style={{cursor:"pointer",color:"#8c2734",fontWeight:800,paddingBlock:10}}>Cum facem împreună?</summary>
 <p><b>Adultul</b> · {adult}</p><p><b>Copilul</b> · {kid}</p></details>
 <a style={{display:"block",paddingBlock:10,color:"#443288",textDecoration:"underline"}} href={links[url]} target="_blank" rel="noopener noreferrer">{label} ↗</a>
 {extra[icon] && <a href={extra[icon][1]} target="_blank" rel="noopener noreferrer" style={{display:"block",paddingBlock:10,color:"#443288",textDecoration:"underline"}}>{extra[icon][0]} (EN) ↗</a>}
 </article>)}</div></section>)}
 <p>RO înseamnă română, EN înseamnă engleză. Linkurile deschid site-urile autorilor. Unele modele diferă de variantele KidsCity.</p>
 <Link className="recipe-button" href="/bucataria-kids">Bucătăria KidsCity →</Link>
 </main>
}
