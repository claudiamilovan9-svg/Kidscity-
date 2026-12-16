import { pageSeo } from "@/lib/seo";
import ActivityDirectory from "@/components/activity-directory";
import { ThemeLinks } from "@/components/theme-guide";
import Link from "next/link";

export const metadata = pageSeo("/locuri-de-joaca");

export default function Page() {
  return <main>
    <section style={{padding:"16px 16px 0",maxWidth:1100,margin:"auto"}}>
      <h1 style={{margin:"0 0 8px"}}>Locuri de joacă</h1>
    </section>
    <ThemeLinks parent="/locuri-de-joaca"/>
    <ActivityDirectory playgroundOnly/>
    <section aria-label="Informații despre catalog" style={{padding:"8px 16px 24px",maxWidth:1100,margin:"auto",fontSize:"0.9rem",lineHeight:1.55,color:"#59466d"}}>
      <p>Descoperă spații de joacă, petreceri pentru copii și alternative de recreere indoor. Locațiile care ne-au transmis acordul de publicare apar primele, fără a însemna o garanție a programului sau disponibilității. Confirmă accesul public, rezervarea și tarifele direct cu organizatorul.</p>
      <p>Fotografiile reale ale locațiilor sunt identificate în galerie; imaginile cu licență deschisă păstrează atribuirea. Pentru celelalte locații păstrăm ilustrații generice, fără persoane, care nu reprezintă dotările reale.</p>
      <Link className="text-link" href="/aniversari">Vezi și aniversările →</Link>
    </section>
  </main>;
}
