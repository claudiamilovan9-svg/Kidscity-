import Link from "next/link";
import styles from "./legal.module.css";

type LegalSection = {title:string;body:string};
type LegalReference = {label:string;href:string};

const links = [["/confidentialitate","Confidențialitate"],["/termeni-si-conditii","Termeni și condiții"],["/cookies","Cookies"]];
export default function LegalPage({title,active,sections,notice="Documentul este în curs de validare.",references=[]}:{title:string;active:string;sections:LegalSection[];notice?:string;references?:LegalReference[]}) {
 return <main className={styles.shell}>
 <Link href="/" className={styles.back}>← Înapoi la KidsCity</Link>
 <header className={styles.hero}><span className="eyebrow">CENTRUL JURIDIC KIDSCITY</span><h1>{title}</h1><p>Informații despre utilizarea platformei și protecția datelor.</p><span className={styles.status}>Informare provizorie · actualizată la 16 decembrie 2026</span></header>
 <nav className={styles.nav} aria-label="Documente juridice">{links.map(([href,label])=><Link key={href} href={href} aria-current={active===href?"page":undefined}>{label}</Link>)}</nav>
 <article className={styles.article}><p className={styles.notice}>{notice}</p>{sections.map((s,i)=><section key={s.title}><h2>{i+1}. {s.title}</h2>{s.body.split("\n\n").map((paragraph,j)=><p key={j}>{paragraph}</p>)}</section>)}{references.length>0&&<section><h2>Resurse oficiale</h2><ul>{references.map(r=><li key={r.href}><a href={r.href} target="_blank" rel="noopener noreferrer">{r.label} ↗</a></li>)}</ul></section>}</article>
 <aside className={styles.contact}><h2>Ai întrebări?</h2><p>Contactează KidsCity la <a href="mailto:contact@kidscityapp.ro">contact@kidscityapp.ro</a>.</p></aside>
 </main>;
}
