import Link from "next/link";
import {pageSeo} from "@/lib/seo";
import KitchenPlanner from "@/components/kitchen-planner";
export const metadata=pageSeo("/bucataria-kids/planificator");
export default function Page(){return <main className="listing-page party-page"><div className="party-wrap"><Link className="party-back" href="/bucataria-kids">← Bucătăria KidsCity</Link><header className="party-hero"><span aria-hidden="true">🥗</span><div><h1>Meniul și lista mea de cumpărături</h1><p>Planifică mesele și pachețelul școlar pentru întreaga săptămână. Bifează ingredientele direct la cumpărături.</p></div></header><KitchenPlanner/></div></main>;}
