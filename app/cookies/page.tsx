import type { Metadata } from "next";
import LegalPage from "../legal/LegalPage";
export const metadata: Metadata = {title: "Politica de cookies | KidsCity", robots:{index:false,follow:true}};
export default function Page(){return <LegalPage title="Politica de cookies" active="/cookies" notice="Informare provizorie bazată pe codul KidsCity. Inventarul complet al cookie-urilor și durata acestora trebuie verificate înainte de validarea finală." sections={[
  {
    "title": "Ce sunt cookie-urile și stocarea locală",
    "body": "Cookie-urile și stocarea locală permit browserului să păstreze informații necesare pentru funcțiile folosite. Nu toate tehnologiile de stocare sunt cookie-uri."
  },
  {
    "title": "Autentificare și sesiune",
    "body": "Supabase Auth, prin integrarea Next.js, folosește date de sesiune în cookie-uri pentru a permite autentificarea și menținerea conexiunii. La autentificare se pot folosi și tehnologii necesare fluxului de confirmare sau de conectare cu Google. Blocarea acestor cookie-uri poate împiedica autentificarea. Ieșirea din cont încheie sesiunea în browser."
  },
  {
    "title": "Preferințe și favorite",
    "body": "KidsCity păstrează în localStorage preferința de limbă (kc-language) și favoritele vizitatorului (kidscity-favorites-v1). Ele rămân în browser până când sunt șterse ori actualizate. Poți sincroniza favoritele cu un cont în mod voluntar. Busola cere permisiunea browserului pentru geolocație și nu salvează coordonatele în funcția respectivă."
  },
  {
    "title": "Statistici și servicii externe",
    "body": "Vercel Web Analytics colectează date despre vizitele pe paginile publice; codul KidsCity elimină parametrii de căutare și fragmentele din URL și nu trimite vizite de pe paginile private. Conform documentației Vercel, această tehnologie nu folosește cookie-uri ale terților. Autentificarea prin Google și linkurile externe pot utiliza propriile tehnologii, în funcție de serviciu. Fonturile web sunt încărcate de la Google Fonts."
  },
  {
    "title": "Controlul din browser",
    "body": "Poți administra sau șterge cookie-urile și datele locale din setările browserului; ștergerea poate elimina favoritele locale, preferința de limbă și sesiunea. Poți revoca accesul la locație din setările site-ului. Inventarul complet și duratele tehnologiilor utilizate trebuie încă verificate; nu afirmăm că au fost auditate toate cookie-urile."
  }
]} references={[
  {
    "label": "Vercel Web Analytics – confidențialitate",
    "href": "https://vercel.com/docs/analytics/privacy-policy"
  },
  {
    "label": "Supabase Auth – integrare server și browser",
    "href": "https://supabase.com/docs/guides/auth/server-side"
  }
]}/>;}
