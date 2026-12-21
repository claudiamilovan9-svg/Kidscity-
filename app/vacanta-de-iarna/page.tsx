import Link from "next/link";
import { pageSeo } from "@/lib/seo";
import { bucharestDayKey } from "@/lib/catalog-search";
import { homeActivities } from "@/lib/home-activities";
import { winterDays, WINTER_LABEL, WINTER_START, WINTER_END } from "@/lib/winter-vacation";
import WinterPlanner from "./WinterPlanner";
import styles from "./winter.module.css";

export const metadata = pageSeo("/vacanta-de-iarna");
export const dynamic = "force-dynamic";

export default function WinterVacationPage() {
  const today = bucharestDayKey(new Date());
  const plan = winterDays.map(day => {
    const activity = homeActivities.find(item => item.slug === day.homeSlug);
    return { ...day, home: activity ? {
      title: activity.title, age: activity.age.replaceAll("-", " ").replace(/^(\d+) (\d+)/, "$1–$2"),
      minutes: activity.minutes, cost: activity.cost, href: "/activitati-acasa/idei/" + activity.slug
    } : null };
  });
  return <main className={styles.page}>
    <nav aria-label="Navigare"><Link href="/">Acasă</Link> / <Link href="/scoala">Școală</Link> / Vacanța de iarnă</nav>
    <header className={styles.hero}>
      <div>
        <p className={styles.dateLabel}><span aria-hidden="true">❄️</span> {WINTER_LABEL}</p>
        <h1>Vacanța de iarnă cu KidsCity</h1>
        <p>19 zile de joacă, descoperire și timp în familie. Alege o zi pentru idei acasă, ieșiri și evenimente în Timișoara și împrejurimi.</p>
        {today > WINTER_END && <p className={styles.archive}>Acest calendar este pentru vacanța 2026–2027.</p>}
        {today < WINTER_START && <p className={styles.archive}>Pregătește din timp activitățile pentru vacanță.</p>}
        <a className={styles.primary} href="#calendar-vacanta">Alege o zi ↓</a>
      </div>
      <div className={styles.heroSymbol} aria-hidden="true">☃️</div>
    </header>
<Link href="/revelion-2027" style={{display:"block",padding:"16px 18px",borderRadius:18,background:"#322064",color:"white",marginTop:12,textDecoration:"none"}}><strong style={{color:"#ffde7a",fontSize:18}}>🎉 Revelion cu copiii 2027 →</strong><small style={{display:"block",color:"white"}}>31 decembrie în Timișoara · Bingo și petrecere acasă</small></Link>
    <WinterPlanner days={plan} today={today}/>
    <section className={styles.more} aria-labelledby="more-winter">
      <h2 id="more-winter">Mai multe idei pentru zilele libere</h2>
      <div className={styles.moreGrid}>
        <Link href="/gratuit"><span aria-hidden="true">🎁</span><strong>Activități gratuite</strong></Link>
        <Link href="/activitati-acasa"><span aria-hidden="true">🎨</span><strong>Joacă acasă</strong></Link>
        <Link href="/ghid-familie/tabere"><span aria-hidden="true">🏕️</span><strong>Tabere și vacanțe</strong></Link>
        <Link href="/calendar-familie"><span aria-hidden="true">📅</span><strong>Calendarul familiei</strong></Link>
      </div>
      <p className={styles.note}>Ideile zilnice sunt sugestii KidsCity, nu evenimente confirmate. Pentru locații și evenimente consultă programul, tarifele, restricțiile de vârstă și disponibilitatea la organizator, mai ales în zilele de sărbătoare. Activitățile acasă sunt cu materiale obișnuite, dacă le aveți deja; adaptează-le vârstei și supraveghează copilul.</p>
      <Link href="/scoala/calendar" className={styles.textLink}>Verifică datele în calendarul școlar →</Link>
    </section>
  </main>;
}
