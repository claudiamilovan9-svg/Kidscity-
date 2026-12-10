import Image from "next/image";
import {pageSeo} from "@/lib/seo";
import {homeActivities} from "@/lib/home-activities";
import HomeActivityLinks from "@/components/home-activity-links";
import HomeActivityCatalog from "@/components/home-activity-catalog";
import HomeActivitySafety from "@/components/home-activity-safety";
export const metadata=pageSeo("/activitati-acasa");
export default function Page(){return <main className="recipe-page home-activities-page">
 <header className="recipe-hero home-activity-hero"><div><span className="recipe-kicker">JOACĂ ȘI DESCOPERIRE · KIDSCITY</span><h1>Activități acasă</h1><p>40 de idei pentru zilele în familie: artă, mici experimente, jocuri de mișcare și învățare prin joacă.</p><a className="recipe-button" href="#idei">Descoperă activitățile ↓</a></div><figure><Image src="/images/activitati-acasa.webp" alt="Imagine ilustrativă cu materiale de pictură, jocuri și experimente simple" width={1000} height={667} sizes="(max-width: 700px) 100vw, 550px" priority/><figcaption>Imagine ilustrativă</figcaption></figure></header>
 <HomeActivityLinks/><section id="idei"><h2>Toate activitățile</h2><HomeActivityCatalog activities={homeActivities}/></section><HomeActivitySafety/>
 </main>;}
