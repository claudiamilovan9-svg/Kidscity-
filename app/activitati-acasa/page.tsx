import Image from "next/image";
import Link from "next/link";
import {pageSeo} from "@/lib/seo";
import {homeActivities} from "@/lib/home-activities";
import HomeActivityLinks from "@/components/home-activity-links";
import HomeActivityCatalog from "@/components/home-activity-catalog";
import HomeActivitySafety from "@/components/home-activity-safety";
export const metadata=pageSeo("/activitati-acasa");
export default function Page(){return <main className="recipe-page home-activities-page">
 <header className="recipe-hero home-activity-hero"><div><span className="recipe-kicker">JOACĂ ȘI DESCOPERIRE · KIDSCITY</span><h1>Activități acasă</h1><p>40 de idei pentru zilele în familie: artă, mici experimente, jocuri de mișcare și învățare prin joacă.</p><a className="recipe-button" href="#idei">Descoperă activitățile ↓</a></div><figure><Image src="/images/activitati-acasa.webp" alt="Imagine ilustrativă cu materiale de pictură, jocuri și experimente simple" width={1000} height={667} sizes="(max-width: 700px) 100vw, 550px" priority/><figcaption>Imagine ilustrativă</figcaption></figure></header>
 <Link href="/activitati-acasa/misiunile-lui-kiki" className="party-cta" style={{margin:"18px 0"}}><span aria-hidden="true">🔎</span><div><strong>Misiunile secrete ale lui Kiki</strong><small>20 de mistere pentru 5–12 ani · joacă online sau descarcă fișele gratuite</small></div><b aria-hidden="true">→</b></Link>
 <Link href="/activitati-acasa/clubul-lui-kiki" className="party-cta" style={{margin:"18px 0",background:"#397d73"}}><span aria-hidden="true">✨</span><div><strong>Clubul de joacă al lui Kiki</strong><small>Emoții, escape room, experimente, povești, memorie și pașaport de explorator</small></div><b aria-hidden="true">→</b></Link>
 <HomeActivityLinks/><section id="idei"><h2>Toate activitățile</h2><HomeActivityCatalog activities={homeActivities}/></section><HomeActivitySafety/>
 </main>;}
