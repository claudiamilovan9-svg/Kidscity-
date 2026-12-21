"use client";
import { House, Compass, CalendarDays, Heart, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const languages = ["ro","en","de","hu","sr"] as const;
const translations = [["Medici și sănătate","Doctors & health","Ärzte & Gesundheit","Orvosok és egészség","Lekari i zdravlje"],["Despre noi","About us","Über uns","Rólunk","O nama"],["Ghidul familiei","Family guide","Familienratgeber","Családi útmutató","Porodični vodič"],["Evenimente & cinema","Events & cinema","Veranstaltungen & Kino","Események és mozi","Događaji i bioskop"],["Școală","School","Schule","Iskola","Škola"],["Locuri de joacă","Playgrounds","Spielplätze","Játszóterek","Igrališta"],["Acasă","Home","Startseite","Kezdőlap","Početna"],["Cursuri și activități","Classes & activities","Kurse & Aktivitäten","Tanfolyamok és programok","Kursevi i aktivnosti"],["Evenimente","Events","Veranstaltungen","Események","Događaji"],["Cinema","Cinema","Kino","Mozi","Bioskop"],["Furnizori","Providers","Anbieter","Szolgáltatók","Pružaoci usluga"],["Categorii","Categories","Kategorien","Kategóriák","Kategorije"],["Cum funcționează","How it works","So funktioniert’s","Hogyan működik","Kako funkcioniše"],["Pentru organizatori","For organisers","Für Veranstalter","Szervezőknek","Za organizatore"],["Busola","Compass","Kompass","Iránytű","Kompas"],["Favorite","Favourites","Favoriten","Kedvencek","Omiljeno"],["Mai mult","More","Mehr","Továbbiak","Više"],["Weekend în familie","Family weekend","Familienwochenende","Családi hétvége","Porodični vikend"],["Gratuit","Free","Kostenlos","Ingyenes","Besplatno"],["Hartă","Map","Karte","Térkép","Mapa"],["Aniversări","Birthdays","Geburtstage","Születésnapok","Rođendani"],["Evenimente speciale","Special events","Besondere Veranstaltungen","Különleges események","Posebni događaji"],["Navigare principală","Main navigation","Hauptnavigation","Fő navigáció","Glavna navigacija"],["Navigare mobilă","Mobile navigation","Mobile Navigation","Mobil navigáció","Mobilna navigacija"],["Mai multe secțiuni","More sections","Weitere Bereiche","További részek","Više odeljaka"],["Traducere parțială (beta). Conținutul rămâne în română.","Partial translation (beta). Content remains in Romanian.","Teilübersetzung (Beta). Inhalte bleiben auf Rumänisch.","Részleges fordítás (béta). A tartalom román nyelvű.","Delimičan prevod (beta). Sadržaj ostaje na rumunskom."]];
const links = [
  ["/", "Acasă"], ["/activitati", "Cursuri și activități"], ["/locuri-de-joaca","Locuri de joacă"], ["/evenimente", "Evenimente & cinema"],
   ["/scoala", "Școală"], ["/furnizori", "Furnizori"],
  ["/#categorii", "Categorii"], ["/#cum-functioneaza", "Cum funcționează"], ["/#furnizori", "Pentru organizatori"]
];

export default function GlobalNavigation() {
  const pathname = usePathname();
  const [language,setLanguage] = useState("ro");
  useEffect(()=>{try{const saved=localStorage.getItem("kc-language");if(saved && languages.some(l=>l===saved))setLanguage(saved);}catch{}},[]);
  const t=(label:string)=>translations.find(row=>row[0]===label)?.[Math.max(0,languages.findIndex(l=>l===language))] ?? label;
  const choose=(value:string)=>{setLanguage(value);try{localStorage.setItem("kc-language",value);window.dispatchEvent(new Event("kc-language-change"));}catch{}};
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => { window.removeEventListener("hashchange", sync); window.removeEventListener("popstate", sync); };
  }, [pathname]);
  const [more,setMore]=useState(false);
  useEffect(()=>setMore(false),[pathname,hash]);
  return <><div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,flexWrap:"wrap",padding:"0 12px 6px"}}><label style={{fontSize:12,color:"#5843a8"}}>🌐 <select aria-label="Language / Limbă" value={language} onChange={e=>choose(e.target.value)} style={{fontSize:12,border:"1px solid #e5dcef",borderRadius:8,padding:4}}>{languages.map((l,i)=><option key={l} value={l}>{["RO · Română","EN · English","DE · Deutsch","HU · Magyar","SR · Srpski"][i]}</option>)}</select></label>{language!=="ro"&&<small lang={language} style={{fontSize:11,color:"#69758a"}}>{t("Traducere parțială (beta). Conținutul rămâne în română.")}</small>}</div><nav lang={language} className="kc-global-links" aria-label={t("Navigare principală")}>{links.filter(([href])=>!href.startsWith("/#")&&href!=="/furnizori").map(([href,label]) => {
    const active = href === "/" ? pathname === "/" && !links.some(([url]) => url === "/" + hash && url !== "/") :
      href.startsWith("/#") ? (pathname === "/" && href === "/" + hash) || (href === "/#furnizori" && pathname.startsWith("/pentru-furnizori")) :
      pathname === href || pathname.startsWith(href + "/") || (href === "/evenimente" && (pathname === "/cinema-pentru-copii" || pathname === "/evenimente-speciale"));
    return <Link key={href} href={href} aria-current={active ? (href.includes("#") && pathname === "/" ? "location" : "page") : undefined} onClick={() => {setMore(false);setHash(href.includes("#") ? "#" + href.split("#")[1] : "");}}>{t(label)}</Link>;
  })}</nav><nav className="kc-bottom-nav" lang={language} aria-label={t("Navigare mobilă")}>{[["/","Acasă",House],["/#busola-title","Busola",Compass],["/evenimente","Evenimente & cinema",CalendarDays],["/favorite","Favorite",Heart]].map(([href,label,Icon])=>{const H=href as string;const Glyph=Icon as typeof House;const active=H.includes("#")?pathname==="/"&&hash==="#busola-title":(pathname===H&&(H!=="/"||hash!=="#busola-title"))||(H==="/evenimente"&&(pathname === "/cinema-pentru-copii" || pathname === "/evenimente-speciale"));return <Link key={H} href={H} aria-current={active?"page":undefined} onClick={()=>{setMore(false);setHash(H.includes("#")?"#busola-title":"");}}><Glyph size={21}/><span>{t(label as string)}</span></Link>})}<button type="button" aria-expanded={more} aria-controls="kc-more" onClick={()=>setMore(v=>!v)}><Menu size={21}/><span>{t("Mai mult")}</span></button></nav>{more&&<nav id="kc-more" className="kc-more-menu" lang={language} aria-label={t("Mai multe secțiuni")}>{[["/furnizori","Furnizori"],["/locuri-de-joaca","Locuri de joacă"],["/#categorii","Categorii"],["/pentru-furnizori","Pentru organizatori"],["/weekend","Weekend în familie"],["/gratuit","Gratuit"],["/ghid-familie","Ghidul familiei"],["/calendar-familie","Calendarul familiei"],["/bucataria-kids","Bucătăria KidsCity"],["/activitati-acasa","Activități acasă"],["/scoala","Școală"],["/harta","Hartă"],["/aniversari","Aniversări"],["/evenimente-speciale","Evenimente speciale"],["/sanatate","Medici și sănătate"],["/despre-noi","Despre noi"]].map(([href,label])=><Link key={href} href={href} onClick={()=>{setMore(false);setHash(href.includes("#")?"#"+href.split("#")[1]:"");}}>{t(label)}</Link>)}</nav>}</>;
}
