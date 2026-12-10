import { pageSeo } from "@/lib/seo";
import ActivityDirectory from "@/components/activity-directory";
import Link from "next/link";
export const metadata = pageSeo("/locuri-de-joaca");
export default function Page(){return <main><section style={{padding:"24px",maxWidth:1100,margin:"auto"}}><span className="eyebrow">KIDSCITY</span><h1>Locuri de joacă</h1><p>Descoperă spații de joacă și petreceri pentru copii. Confirmă accesul public, rezervarea și tarifele direct cu organizatorul.</p><p style={{fontSize:"0.9rem",color:"#59466d"}}>Fotografiile reale sunt marcate cu anul și sursa. Pentru celelalte locații păstrăm ilustrații generice, fără persoane, care nu reprezintă dotările reale.</p><Link href="/aniversari">Vezi și aniversările →</Link></section><ActivityDirectory playgroundOnly/></main>}