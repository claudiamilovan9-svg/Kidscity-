import type { Metadata } from "next";
import LegalPage from "../legal/LegalPage";
export const metadata: Metadata = {title: "Politica de confidențialitate | KidsCity", robots:{index:false,follow:true}};
export default function Page(){return <LegalPage title="Politica de confidențialitate" active="/confidentialitate" notice="Această informare descrie funcționalitățile și serviciile tehnice identificate. Nu este încă politica finală validată: temeiurile, păstrarea datelor și garanțiile transferurilor necesită confirmare. Pentru orice întrebare, scrie la contact@kidscityapp.ro." sections={[
  {
    "title": "Cine administrează KidsCity și cum ne contactezi",
    "body": "Operatorul datelor cu caracter personal pentru platforma KidsCity este Claudia Milovan, persoană fizică, fondatoarea inițiativei KidsCity din Timișoara, România. Pentru întrebări privind prelucrarea datelor, actualizări, retrageri sau exercitarea drepturilor, ne poți scrie la contact@kidscityapp.ro. Adresa profesională de corespondență, dacă este necesară, va fi completată după confirmare."
  },
  {
    "title": "Ce date pot fi prelucrate",
    "body": "Poți consulta catalogul public fără cont. Dacă îți creezi un cont, sunt prelucrate numele, adresa de email, datele de autentificare și de sesiune, iar în cazul autentificării prin Google, datele de identificare furnizate de serviciul Google.\n\nFuncțiile folosite voluntar pot include favoritele, denumirea familiei, numele sau apelativul copiilor, culoarea profilului, membri și invitații în familie, evenimentele din calendar, orarul, locații, notițe, rutina, steluțele și recompensele. Planificatorul de aniversări poate conține date despre aniversare, invitați, locație, buget și organizare; este stocat în cont numai dacă utilizatorul salvează planul. Evită să introduci informații excesive; nu include date medicale, acte de identitate sau parole în câmpuri de text.\n\nDacă soliciți un profil de furnizor, putem primi date profesionale și de contact, informații despre activități și locații, fotografii transmise voluntar și stadiul verificării. Catalogul include și date profesionale disponibile public, provenite din site-uri și alte surse identificate, cu posibilitatea de a cere corectarea sau retragerea lor.\n\nDacă propui un eveniment pentru calendar, sunt stocate detaliile evenimentului, identificatorul contului asociat, data trimiterii și stadiul verificării. Propunerile nu sunt afișate public înainte de verificare. Trimite doar informații destinate publicului și nu include date personale despre copii.\n\nVizitarea site-ului poate genera date tehnice precum adresa IP, informații despre dispozitiv, browser și cereri către infrastructură. Serviciul de analiză a traficului este configurat pentru pagini publice, fără parametrii de căutare ori fragmentele URL. Dacă folosești opțiunea de geolocație, Busola solicită permisiunea browserului; coordonatele sunt folosite temporar în interfață și nu sunt salvate de funcția Busola."
  },
  {
    "title": "De ce folosim datele",
    "body": "Datele sunt folosite pentru funcționarea contului, autentificare, favorite, calendarul familiei, planificator și alte funcții solicitate; pentru verificarea furnizorilor și a propunerilor de evenimente, actualizarea catalogului și răspunsul la mesaje; precum și pentru securitatea și îmbunătățirea platformei. Datele profesionale publice sunt folosite pentru informarea familiilor despre servicii și activități.\n\nTemeiurile juridice propuse, supuse validării: furnizarea funcțiilor solicitate de utilizator (art. 6 alin. (1) lit. b RGPD, când se aplică), interesul legitim pentru securitate și menținerea unui catalog corect (lit. f, după evaluarea intereselor), consimțământul pentru funcțiile care îl necesită (lit. a) și obligația legală când este aplicabilă (lit. c). Alegerea funcțiilor opționale nu condiționează accesul la catalogul public."
  },
  {
    "title": "Informații despre copii și familia ta",
    "body": "Conturile sunt destinate adulților care organizează activități pentru copii și furnizorilor profesioniști. Folosește un apelativ sau un prenume dacă este suficient pentru funcția dorită. Datele din calendarul comun, profilurile de familie și rutine sunt accesibile membrilor autorizați ai familiei, în funcție de funcție. Invită numai persoane cărora dorești să le oferi acces. Datele copiilor din aceste funcții nu fac parte din catalogul public. Nu încărca fotografii identificabile ale copiilor sau informații sensibile în câmpuri libere."
  },
  {
    "title": "Cine poate primi datele și unde sunt stocate",
    "body": "KidsCity utilizează Supabase pentru autentificare și baza de date (proiectul este configurat în regiunea us-east-1, Statele Unite ale Americii), Vercel pentru găzduire și analiza traficului de pe paginile publice, servicii de email pentru confirmări și comunicare, Google pentru autentificarea opțională și fonturi web. Membrii autorizați ai unei familii pot vedea datele pe care le partajezi în acea familie; dacă folosești funcții de contact sau de rezervare externă, furnizorii respectivi primesc informațiile pe care alegi să le trimiți direct lor.\n\nDatele pot fi prelucrate și în afara Spațiului Economic European. Supabase și Vercel publică acorduri de prelucrare care includ mecanisme pentru transferuri internaționale, inclusiv clauze contractuale standard în condițiile documentelor lor. Aplicabilitatea exactă a acordurilor, lista completă a furnizorilor și garanțiile de transfer pentru KidsCity trebuie confirmate înainte de validarea finală. Poți cere informații sau o copie a garanțiilor aplicabile prin email. Site-urile deschise prin linkuri externe au propriile politici."
  },
  {
    "title": "Păstrarea și protejarea datelor",
    "body": "Datele contului și ale funcțiilor salvate sunt necesare cât timp acestea sunt utilizate. Nu există încă în această informare un calendar validat al termenelor concrete de păstrare și ștergere pentru conturi inactive, comunicații, jurnale tehnice și copii de siguranță; acesta va fi completat înainte de definitivare. Alege doar datele strict necesare funcției folosite.\n\nAccesul la funcțiile private presupune autentificare și reguli de acces la date. Nicio măsură de securitate nu poate garanta protecția absolută. Folosește o parolă unică și informează-ne dacă suspectezi accesul neautorizat."
  },
  {
    "title": "Drepturile tale",
    "body": "În condițiile RGPD, poți solicita acces la date, rectificare, ștergere, restricționarea prelucrării, portabilitate și poți formula opoziție; când prelucrarea se bazează pe consimțământ, îl poți retrage. Poți contacta operatorul la contact@kidscityapp.ro. Pentru a proteja datele, poate fi necesară verificarea identității solicitantului. Retragerea consimțământului nu afectează prelucrarea efectuată anterior retragerii."
  },
  {
    "title": "Ștergerea contului și a informațiilor",
    "body": "Pentru a solicita ștergerea contului sau a unor date, scrie la contact@kidscityapp.ro de la adresa asociată contului. În cazul datelor partajate într-o familie, solicită și clarificarea obiectului ștergerii (profil, calendar, invitații, planuri). Solicitările sunt analizate potrivit drepturilor aplicabile, inclusiv eventualelor obligații legale de păstrare. Nu promitem ștergerea instantanee a copiilor de siguranță sau a tuturor datelor partajate."
  },
  {
    "title": "Autoritatea de supraveghere",
    "body": "Dacă ai preocupări privind prelucrarea datelor, ne poți contacta direct. Ai și dreptul de a adresa o plângere autorității competente pentru protecția datelor, inclusiv Autorității Naționale de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP) din România."
  }
]} references={[
  {
    "label": "Regulamentul general privind protecția datelor (RGPD)",
    "href": "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX%3A32016R0679"
  },
  {
    "label": "ANSPDCP – autoritatea de supraveghere",
    "href": "https://www.dataprotection.ro/"
  },
  {
    "label": "Supabase – acord de prelucrare a datelor",
    "href": "https://supabase.com/legal/customer-resources/data-processing-addendum"
  },
  {
    "label": "Vercel – acord de prelucrare a datelor",
    "href": "https://vercel.com/legal/dpa"
  }
]}/>;}
