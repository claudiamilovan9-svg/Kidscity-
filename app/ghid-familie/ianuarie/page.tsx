import Link from "next/link";
import { pageSeo } from "@/lib/seo";

export const metadata = pageSeo("/ghid-familie/ianuarie");

const groups = [
  ["limbaj","Logopedie și psihologie pentru copii","Întreabă cine face prima evaluare, cât durează și cum sunt implicați părinții.",
    ["MindMed · servicii pentru copii și adolescenți","https://mindmed.ro/"],
    ["Specialiști în KidsCity","/ghid-familie/specialisti"]],
  ["miscare","Kinetoterapie pentru copii","Înainte de programare, întreabă ce documente sunt necesare și dacă prima întâlnire include o evaluare.",
    ["Socrates Clinic · recuperare pediatrică","https://www.socratesclinic.ro/servicii/recuperare-pediatrica-timisoara/"],
    ["Clinica Klass · recuperare pentru copii","https://clinica-klass.ro/solution/recuperare-medicala-copii/"],
    ["Sănătate în KidsCity","/sanatate"]],
  ["apa","Înot pentru bebeluși","Alege bazinul din Timișoara sau Dumbrăvița și verifică vârsta minimă pentru grupa respectivă, accesul părintelui în apă și echipamentul necesar.",
    ["Happy Swim School · Baby Swim","https://www.inotam.ro/programe/baby-swim"],
    ["Vezi bazinele","https://www.inotam.ro/locatii"],
    ["Alte idei pentru bebeluși","/baby"]],
  ["natura","Echitație și natură","Pentru o primă lecție, întreabă dacă se lucrează individual și dacă există manej acoperit. Pentru o plimbare în familie, încercați să găsiți trei tipuri de urme în parc.",
    ["Asociația Ecvestră Cantemir · detalii pe Clubul Copiilor","https://www.clubulcopiilor.ro/activitate/cursuri-de-echitatie-pentru-copii-la-asociatia-ecvestra-cantemir-timisoara/"],
    ["Locuri de joacă în aer liber","/locuri-de-joaca/exterior"]],
  ["atelier","Ateliere de gătit și creație","La Cook & Go, întreabă dacă există o sesiune pentru copii la Kuxa Studio și ce ingrediente se folosesc. Pentru ceramică, verifică dacă prețul include arderea obiectului.",
    ["Cook & Go · locația din Timișoara","https://www.cookngo.ro/locatie-timisoara"],
    ["Gruni For Fun · ceramică","https://gruni-for-fun.ro/ateliere-de-ceramica/"],
    ["Gătiți împreună acasă","/bucataria-kids"]],
  ["petreceri","Furnizori pentru aniversări","Compară ofertele pentru același număr de invitați. Cere separat costul meniului, al animatorului și al unei ore suplimentare.",
    ["ANIMUS Arena · petrecere pe podea LED","https://animusarena.ro/aniversari-copii-timisoara"],
    ["Drimoland · petreceri pentru copii","https://drimoland.ro/aniversari-petreceri-copii"],
    ["Locații și furnizori","/aniversari"],
    ["Planifică bugetul","/aniversari/planificator"]],
  ["gratuit","Activități gratuite în familie","Muzeul Interactiv al Copiilor anunță acces gratuit în ultima miercuri a lunii. În ianuarie 2027, aceasta cade pe 27. Verifică programul și rezervările înainte de plecare.",
    ["MIC · programul muzeului","https://mic-tm.ro/"],
    ["Vezi activitățile gratuite","/gratuit"],
    ["Jocuri pentru acasă","/activitati-acasa"]]
] as const;

export default function JanuaryGuide(){
  return <main className="jan">
    <Link href="/ghid-familie">← Ghidul familiei</Link>
    <header><small>TIMIȘOARA ȘI ÎMPREJURIMI · 2027</small>
      <h1>Ianuarie cu copiii</h1>
      <p>Alege ce cauți și vezi unde poți merge. Confirmă locurile, vârstele și tarifele direct cu organizatorii. Listările sunt informative și nu implică un parteneriat.</p>
    </header>
    <nav aria-label="Alege categoria">{groups.map(([id,title])=><a key={id} href={"#"+id}>{title}</a>)}</nav>
    <div>{groups.map(([id,title,tip,...links],i)=><section key={id} id={id}>
      <small>0{i+1} / 07</small><h2>{title}</h2><p>{tip}</p>
      {links.map(([label,url])=>url.startsWith("/")?<Link key={url} href={url}>{label} →</Link>:<a key={url} href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}
    </section>)}</div>
    <style>{`
      .jan{max-width:1080px;margin:auto;padding:24px 16px 96px;color:#213452}
      .jan header{background:#e2f5ee;padding:clamp(20px,4vw,40px);margin:18px 0;border-radius:24px}
      .jan h1{font-size:clamp(30px,5vw,52px);margin:8px 0}.jan p{line-height:1.55;max-width:68ch}
      .jan a{display:block;color:#443689;font-weight:700;padding:11px 0;text-decoration:underline;text-underline-offset:3px}
      .jan nav{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
      .jan nav a{background:#efedff;padding:12px 16px;border-radius:20px;text-decoration:none}
      .jan>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:16px}
      .jan section{scroll-margin-top:110px;border:1px solid #dfe4ee;border-radius:22px;padding:22px;background:white}
      .jan section:target{outline:3px solid #745eb5}.jan small{font-weight:800;color:#216151;letter-spacing:1px}
      .jan h2{margin:8px 0;font-size:23px}.jan section a{border-top:1px solid #eee}
    `}</style>
  </main>
}