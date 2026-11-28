"use client";
import { House, Compass, CalendarDays, Heart, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/", "Acasă"], ["/activitati", "Cursuri și activități"], ["/evenimente", "Evenimente"],
  ["/cinema-pentru-copii", "Cinema"], ["/furnizori", "Furnizori"],
  ["/#categorii", "Categorii"], ["/#cum-functioneaza", "Cum funcționează"], ["/#furnizori", "Pentru organizatori"]
];

export default function GlobalNavigation() {
  const pathname = usePathname();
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
  return <><nav className="kc-global-links" aria-label="Navigare principală">{links.slice(0,5).map(([href,label]) => {
    const active = href === "/" ? pathname === "/" && !links.some(([url]) => url === "/" + hash && url !== "/") :
      href.startsWith("/#") ? (pathname === "/" && href === "/" + hash) || (href === "/#furnizori" && pathname.startsWith("/pentru-furnizori")) :
      pathname === href || pathname.startsWith(href + "/");
    return <Link key={href} href={href} aria-current={active ? (href.includes("#") && pathname === "/" ? "location" : "page") : undefined} onClick={() => {setMore(false);setHash(href.includes("#") ? "#" + href.split("#")[1] : "");}}>{label}</Link>;
  })}</nav><nav className="kc-bottom-nav" aria-label="Navigare mobilă">{[["/","Acasă",House],["/#busola-title","Busola",Compass],["/evenimente","Evenimente",CalendarDays],["/favorite","Favorite",Heart]].map(([href,label,Icon])=>{const H=href as string;const Glyph=Icon as typeof House;const active=H.includes("#")?pathname==="/"&&hash==="#busola-title":pathname===H&&(H!=="/"||hash!=="#busola-title");return <Link key={H} href={H} aria-current={active?"page":undefined} onClick={()=>{setMore(false);setHash(H.includes("#")?"#busola-title":"");}}><Glyph size={21}/><span>{label as string}</span></Link>})}<button type="button" aria-expanded={more} aria-controls="kc-more" onClick={()=>setMore(v=>!v)}><Menu size={21}/><span>Mai mult</span></button></nav>{more&&<nav id="kc-more" className="kc-more-menu" aria-label="Mai multe secțiuni">{[["/#categorii","Categorii"],["/pentru-furnizori","Pentru organizatori"],["/weekend","Weekend în familie"],["/gratuit","Gratuit"],["/harta","Hartă"],["/aniversari","Aniversări"],["/evenimente-speciale","Evenimente speciale"]].map(([href,label])=><Link key={href} href={href} onClick={()=>{setMore(false);setHash(href.includes("#")?"#"+href.split("#")[1]:"");}}>{label}</Link>)}</nav>}</>;
}
