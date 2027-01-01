"use client";
import { House, Compass, CalendarDays, Heart, Sparkles, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const languages = ["ro","en","de","hu","sr"] as const;
const translations = [["Oferte și reduceri","Offers and discounts","Angebote und Rabatte","Ajánlatok és kedvezmények","Ponude i popusti"],["Descoperă","Discover","Entdecken","Felfedezés","Istraži"],["În familie","Family","Familie","Család","Porodica"],["Despre KidsCity","About KidsCity","Über KidsCity","A KidsCityről","O KidsCity"],["Închide","Close","Schließen","Bezárás","Zatvori"],["Calendarul familiei","Family calendar","Familienkalender","Családi naptár","Porodični kalendar"],["Bucătăria KidsCity","KidsCity kitchen","KidsCity Küche","KidsCity konyha","KidsCity kuhinja"],["Activități acasă","At home","Zu Hause","Otthon","Kod kuće"],["Medici și sănătate","Doctors & health","Ärzte & Gesundheit","Orvosok és egészség","Lekari i zdravlje"],["Despre noi","About us","Über uns","Rólunk","O nama"],["Ghidul familiei","Family guide","Familienratgeber","Családi útmutató","Porodični vodič"],["Evenimente & cinema","Events & cinema","Veranstaltungen & Kino","Események és mozi","Događaji i bioskop"],["Școală","School","Schule","Iskola","Škola"],["Locuri de joacă","Playgrounds","Spielplätze","Játszóterek","Igrališta"],["Acasă","Home","Startseite","Kezdőlap","Početna"],["Cursuri și activități","Classes & activities","Kurse & Aktivitäten","Tanfolyamok és programok","Kursevi i aktivnosti"],["Evenimente","Events","Veranstaltungen","Események","Događaji"],["Cinema","Cinema","Kino","Mozi","Bioskop"],["Furnizori","Providers","Anbieter","Szolgáltatók","Pružaoci usluga"],["Categorii","Categories","Kategorien","Kategóriák","Kategorije"],["Cum funcționează","How it works","So funktioniert’s","Hogyan működik","Kako funkcioniše"],["Pentru organizatori","For organisers","Für Veranstalter","Szervezőknek","Za organizatore"],["Busola","Compass","Kompass","Iránytű","Kompas"],["Favorite","Favourites","Favoriten","Kedvencek","Omiljeno"],["Mai mult","More","Mehr","Továbbiak","Više"],["Weekend în familie","Family weekend","Familienwochenende","Családi hétvége","Porodični vikend"],["Gratuit","Free","Kostenlos","Ingyenes","Besplatno"],["Hartă","Map","Karte","Térkép","Mapa"],["Aniversări","Birthdays","Geburtstage","Születésnapok","Rođendani"],["Evenimente speciale","Special events","Besondere Veranstaltungen","Különleges események","Posebni događaji"],["Navigare principală","Main navigation","Hauptnavigation","Fő navigáció","Glavna navigacija"],["Navigare mobilă","Mobile navigation","Mobile Navigation","Mobil navigáció","Mobilna navigacija"],["Mai multe secțiuni","More sections","Weitere Bereiche","További részek","Više odeljaka"],["Traducere parțială (beta). Conținutul rămâne în română.","Partial translation (beta). Content remains in Romanian.","Teilübersetzung (Beta). Inhalte bleiben auf Rumänisch.","Részleges fordítás (béta). A tartalom román nyelvű.","Delimičan prevod (beta). Sadržaj ostaje na rumunskom."]];
const links = [
  ["/", "Acasă"], ["/activitati", "Cursuri și activități"], ["/locuri-de-joaca","Locuri de joacă"], ["/evenimente", "Evenimente & cinema"],
   ["/scoala", "Școală"], ["/furnizori", "Furnizori"],
  ["/#categorii", "Categorii"], ["/#cum-functioneaza", "Cum funcționează"], ["/#furnizori", "Pentru organizatori"]
];

const sections = [["Descoperă",[["/#busola-title","Busola","🧭"],["/evenimente","Evenimente","📅"],["/cinema-pentru-copii","Cinema","🎬"],["/evenimente-speciale","Evenimente speciale","✨"],["/weekend","Weekend în familie","🌳"],["/gratuit","Gratuit","🎁"],["/oferte","Oferte și reduceri","🏷️"],["/harta","Hartă","📍"],["/activitati","Cursuri și activități","🎨"],["/locuri-de-joaca","Locuri de joacă","🛝"],["/#categorii","Categorii","🧭"]]],["În familie",[["/calendar-familie","Calendarul familiei","🗓️"],["/favorite","Favorite","❤️"],["/baby","KidsCity Baby · 0–3 ani","🧸"],["/bucataria-kids","Bucătăria KidsCity","🍎"],["/activitati-acasa","Activități acasă","🏠"],["/scoala","Școală","🎒"],["/sanatate","Medici și sănătate","🩺"],["/ghid-familie","Ghidul familiei","📖"],["/aniversari","Aniversări","🎂"]]],["Despre KidsCity",[["/furnizori","Furnizori","📋"],["/pentru-furnizori","Pentru organizatori","🤝"],["/despre-noi","Despre noi","💜"],["mailto:contact@kidscityapp.ro","Contact","✉️"]]]] as const;
export default function GlobalNavigation({brand,account}:{brand:React.ReactNode;account:React.ReactNode}) {
  const pathname = usePathname();
  const [preferred,setLanguage] = useState("ro");
  const [suggestSr,setSuggestSr] = useState(false);
  const language = pathname === "/sr" ? "sr" : preferred;
  useEffect(()=>{try{setSuggestSr(!localStorage.getItem("kc-language") && /^sr(-|$)/i.test(navigator.language));}catch{}},[]);
  useEffect(()=>{try{const saved=localStorage.getItem("kc-language");if(saved && languages.some(l=>l===saved))setLanguage(saved);}catch{}},[]);
  const t=(label:string)=>translations.find(row=>row[0]===label)?.[Math.max(0,languages.findIndex(l=>l===language))] ?? label;
  const choose=(value:string)=>{setLanguage(value);setSuggestSr(false);if(pathname==="/sr" && value!=="sr") window.location.assign("/");try{localStorage.setItem("kc-language",value);window.dispatchEvent(new Event("kc-language-change"));}catch{}};
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
  }, [pathname]);
  const sheet = useRef<HTMLDialogElement>(null);
  const closeMenu = () => sheet.current?.close();
  useEffect(() => {
    closeMenu();
    const desktop = window.matchMedia("(min-width:801px)");
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  },[pathname,hash]);
  const picker = (<div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,flexWrap:"wrap",padding:"0 12px 6px"}}><label style={{fontSize:12,color:"#5843a8"}}>🌐 <select aria-label="Language / Limbă" value={language} onChange={e=>choose(e.target.value)} style={{fontSize:12,border:"1px solid #e5dcef",borderRadius:8,padding:4}}>{languages.map((l,i)=><option key={l} value={l}>{["RO · Română","EN · English","DE · Deutsch","HU · Magyar","SR · Srpski"][i]}</option>)}</select></label>{pathname!=="/sr" && (language==="sr" || (pathname==="/" && suggestSr)) && <Link lang="sr-Latn" href="/sr" style={{fontWeight:700,color:"#493180"}}>Temišvar sa decom →</Link>}{pathname!=="/sr" && language!=="ro"&&<small lang={language} style={{fontSize:11,color:"#69758a"}}>{t("Traducere parțială (beta). Conținutul rămâne în română.")}</small>}</div>);
  return <>
  <header className="site-header">{brand}<div className="kc-lang-top">{picker}</div>{account}</header>
  <nav lang={language} className="kc-global-links" aria-label={t("Navigare principală")}>{links.filter(([href])=>!href.startsWith("/#")&&href!=="/furnizori").map(([href,label]) => {
    const active = href === "/" ? pathname === "/" && !links.some(([url]) => url === "/" + hash && url !== "/") :
      href.startsWith("/#") ? (pathname === "/" && href === "/" + hash) || (href === "/#furnizori" && pathname.startsWith("/pentru-furnizori")) :
      pathname === href || pathname.startsWith(href + "/") || (href === "/evenimente" && (pathname === "/cinema-pentru-copii" || pathname === "/evenimente-speciale"));
    return <Link key={href} href={href} aria-current={active ? (href.includes("#") && pathname === "/" ? "location" : "page") : undefined} onClick={() => {closeMenu();setHash(href.includes("#") ? "#" + href.split("#")[1] : "");}}>{t(label)}</Link>;
  })}
    <button className="kc-more-desktop" type="button" aria-haspopup="dialog" aria-controls="kc-more" onClick={()=>{sheet.current?.showModal();sheet.current?.scrollTo(0,0)}}><Menu size={16} aria-hidden="true"/>{t("Mai mult")}</button>
  </nav><nav className="kc-bottom-nav" lang={language} aria-label={t("Navigare mobilă")}>{[["/","Acasă",House],["/#busola-title","Busola",Compass],["/evenimente","Evenimente & cinema",CalendarDays],["/favorite","Favorite",Heart]].map(([href,label,Icon])=>{const H=href as string;const Glyph=Icon as typeof House;const active=H.includes("#")?pathname==="/"&&hash==="#busola-title":(pathname===H&&(H!=="/"||hash!=="#busola-title"))||(H==="/evenimente"&&(pathname.startsWith("/evenimente/") || pathname === "/cinema-pentru-copii" || pathname === "/evenimente-speciale"));return <Link key={H} href={H} aria-current={active?"page":undefined} onClick={()=>{closeMenu();setHash(H.includes("#")?"#busola-title":"");}}><Glyph size={21}/><span>{t(label as string)}</span></Link>})}<button type="button" aria-haspopup="dialog" style={{color:"#5940b5"}} onClick={()=>window.dispatchEvent(new Event("kidscity-open-kiki"))}><Sparkles size={21}/><span>Kiki</span></button><button type="button" aria-haspopup="dialog" aria-controls="kc-more" onClick={()=>{sheet.current?.showModal();sheet.current?.scrollTo(0,0)}}><Menu size={21}/><span>{t("Mai mult")}</span></button></nav>
  <dialog ref={sheet} className="kc-sheet" id="kc-more" lang={language} aria-labelledby="kc-menu-title" onClick={e=>{if(e.target===e.currentTarget && e.clientY<e.currentTarget.getBoundingClientRect().top) closeMenu()}}>
   <div className="kc-sheet-head"><strong id="kc-menu-title">{t("Mai multe secțiuni")}</strong><button type="button" aria-label={t("Închide")} onClick={closeMenu}>×</button></div>
   <nav aria-label={t("Mai multe secțiuni")}>
   {sections.map(([title,items])=><section key={title}>
    <h3>{t(title)}</h3>
    <div className="kc-sheet-grid">{items.map(([href,label,icon])=>
     <Link key={href} prefetch={false} href={href} aria-current={pathname+hash===href || pathname===href || pathname.startsWith(href+"/")?"page":undefined} onClick={()=>{closeMenu();setHash(href.includes("#")?"#"+href.split("#")[1]:"")}}>
      <span aria-hidden="true">{icon}</span>{t(label)}
     </Link>)}</div>
   </section>)}
   </nav>
   <hr style={{margin:"18px 0",border:"1px solid #eee9ff"}}/>{picker}
  </dialog></>;
}
