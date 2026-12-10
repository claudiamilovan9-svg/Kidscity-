import { pageSeo } from "@/lib/seo";
export const metadata = pageSeo("/gratuit");
import ActivityDirectory from "@/components/activity-directory";
import EventsCalendar from "@/components/events-calendar";
export default function FreePage(){return <main className="listing-page"><section style={{maxWidth:1120,margin:"24px auto",padding:24,background:"#fffaf4",borderRadius:22}}><span className="eyebrow">BUCURIE PENTRU FIECARE COPIL</span><h1>🎁 KidsCity Gratuit</h1><p>Locuri de joacă, activități și evenimente cu acces gratuit indicat în catalog. Confirmă condițiile la organizator.</p><a href="#calendar-evenimente">Vezi evenimentele gratuite ↓</a></section><ActivityDirectory freeOnly/><EventsCalendar lockedFree/></main>}
