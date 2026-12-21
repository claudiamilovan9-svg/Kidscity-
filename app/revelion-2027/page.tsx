import Link from "next/link";
import Bingo from "./Bingo";
export const metadata={title:"Revelion cu copiii 2027 în Timișoara | KidsCity",description:"Planuri pentru 31 decembrie 2026, bingo în familie și idei pentru petrecerea de la ora 20.",alternates:{canonical:"/revelion-2027"}};
const links=["https://artencounters.ro/eveniment/picasso-en-visite-program-de-vizitare-in-perioada-sarbatorilor/","https://www.casadeculturatm.ro/eveniment/revelion-2027/","https://www.onevent.ro/evenimente/revelionul-copiilor-2027%F0%9F%A5%B3/","https://www.onevent.ro/evenimente/%F0%9F%8E%86-revelionul-copiilor-2026-editia-a-6-a-yuhuu-learning-%F0%9F%8E%86/"];
const events=[
 ["10:00–15:00","Picasso en visite","Art Encounters · Ultima intrare la 14:30. Alegeți fiecare un tablou și încercați să-i inventați un titlu.",0],
 ["În jurul orei 16:00","Petrecere cu cazare la Itzi Bitzi","Str. Ciprian Porumbescu 34 · 350 lei/copil, până pe 1 ianuarie la 12:00. Anunțul indică atât 16:00, cât și 16:05. Confirmați ora sosirii.",2],
 ["19:00","Revelionul copiilor la YuHuu Learning","Str. Panselelor 47 · 550 lei până la 02:00 sau 670 lei până la 13:00, pe 1 ianuarie.",3],
 ["21:00","Muzică în Piața Victoriei","Concert în aer liber pentru publicul larg. Stabiliți un loc de întâlnire și alegeți o zonă departe de boxe.",1]
] as const;
const ideas=[
 ["🎨 Coroana lui 2027","Adultul taie o bandă de carton și o fixează cu bandă adezivă. Copilul scrie 2027 și desenează câte un lucru pe care ar vrea să îl încerce."],
 ["🕵️ Comoara de la miezul serii","Ascunde un bilet sub o pernă, al doilea lângă cărți și o diplomă lângă brad. Fiecare indiciu este un desen al locului următor."],
 ["🍕 Ceasul de pe farfurie","Pe o mini-pizza deja coaptă și răcorită, puneți patru repere din ardei la orele 12, 3, 6 și 9. Două fâșii de cașcaval sunt limbile ceasului."],
 ["🍊 Paharul de sărbătoare","Puneți într-o carafă sucul a două mandarine și 500 ml de apă. Amestecați și inventați un nume pentru băutură. Adultul adaptează gustările la vârstă și alergii."],
 ["💌 Capsula timpului","Fiecare desenează o amintire din 2026 și scrie o dorință. Sigilați plicul și păstrați-l pentru 31 decembrie 2027."],
 ["🎉 Miezul nopții la ora 20","La 19:50, fiecare alege o melodie. Dansați pe rând și opriți muzica la 19:59. În ultimele zece secunde numărați de la 10 la 1 și urați-vă «La mulți ani!»"]
];
export default function Page(){
 return <main style={{maxWidth:880,margin:"auto",padding:"18px 16px 140px",color:"#251946",lineHeight:1.55}}>
 <Link href="/">← KidsCity</Link>
 <header style={{background:"linear-gradient(125deg,#221342,#5930b1)",color:"white",borderRadius:26,textAlign:"center",padding:"28px 14px",marginTop:16}}>
 <strong style={{color:"#ffdf81"}}>✦ TIMIȘOARA · 31 DECEMBRIE 2026 ✦</strong>
 <h1 style={{fontSize:"clamp(30px,5vw,54px)",lineHeight:1.12,color:"white"}}>Revelion cu copiii <span style={{color:"#ffdf81"}}>2027</span></h1>
 <p style={{color:"white"}}>Ieșim în oraș sau facem petrecere în sufragerie?</p>
 <nav style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:8}}>{[["oras","În oraș"],["bingo","Joacă bingo"],["acasa","Acasă"]].map(([id,name])=><a key={id} href={"#"+id} style={{padding:"11px 15px",background:"#92efd7",color:"#251946",fontWeight:800,borderRadius:24}}>{name}</a>)}</nav></header>
 <h2 id="oras" style={{scrollMarginTop:250}}>Joi, 31 decembrie în Timișoara</h2>
 <p>Selecție din anunțurile publice. Verificați locurile disponibile, tariful, vârsta admisă și condițiile de supraveghere direct cu organizatorii.</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",gap:14}}>
 {events.map(([hour,name,info,n])=><article key={name} style={{padding:18,background:"#f3efff",borderRadius:18}}><strong style={{color:"#5930ad"}}>{hour}</strong><h3>{name}</h3><p>{info}</p><a style={{color:"#452298",textDecoration:"underline"}} href={links[n]} target="_blank" rel="noopener noreferrer">Vezi anunțul ↗</a></article>)}</div>
 <p><Link className="recipe-button" href="/evenimente?date=2026-12-31">Programul din calendar pe 31 decembrie →</Link></p>
 <Bingo/>
 <h2 id="acasa" style={{scrollMarginTop:250}}>Revelion acasă, pe ritmul celor mici</h2>
 {ideas.map(([title,desc],i)=><article key={title} style={{padding:"6px 18px",borderRadius:18,background:i%2?"#fff4d8":"#e6faf2",marginBottom:10}}><h3>{title}</h3><p>{desc}</p></article>)}
 <Link className="recipe-button" href="/atelier-de-craciun#aperitive">Vezi și aperitivele de poveste →</Link>
 </main>
}