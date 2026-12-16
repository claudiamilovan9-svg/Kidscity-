import type { Metadata } from "next";
import LegalPage from "../legal/LegalPage";
export const metadata: Metadata = {title: "Termeni și condiții | KidsCity", robots:{index:false,follow:true}};
export default function Page(){return <LegalPage title="Termeni și condiții" active="/termeni-si-conditii" notice="Acesta este un proiect informativ al condițiilor de utilizare. Condițiile contractuale și formularea juridică finală trebuie validate înainte de definitivare." sections={[
  {
    "title": "Ce oferă KidsCity",
    "body": "KidsCity este o inițiativă administrată de Claudia Milovan, persoană fizică, din Timișoara, România. Contact: contact@kidscityapp.ro. KidsCity este o platformă în dezvoltare, cu informații despre cursuri, evenimente, locuri de joacă și alte servicii destinate familiilor. Catalogul public poate fi consultat fără cont. Unele funcții de organizare personală sunt disponibile după autentificare."
  },
  {
    "title": "Conturi și utilizatori",
    "body": "Contul de părinte este destinat adulților; furnizorii au un proces separat de verificare. Protejează datele de acces, oferă informații exacte și nu partaja datele unui copil dacă nu ai dreptul să le folosești. Nu publica date sensibile în câmpuri libere."
  },
  {
    "title": "Utilizarea platformei",
    "body": "Utilizează site-ul pentru scopurile sale legitime, fără a încerca accesarea conturilor altora, alterarea sistemului, răspândirea de informații false sau folosirea neautorizată a materialelor publicate. Funcțiile de familie și planificare depind de datele introduse și de accesul acordat membrilor autorizați."
  },
  {
    "title": "Catalogul și furnizorii",
    "body": "Informațiile provin din surse publice sau de la organizatori și se pot modifica. Mențiunile despre vârstă, tarif, program și disponibilitate trebuie verificate la furnizor. Listarea informativă nu reprezintă automat o recomandare sau o colaborare contractuală. Imaginile ilustrative nu reprezintă locațiile reale. Pentru rectificare sau retragere, furnizorii pot contacta KidsCity."
  },
  {
    "title": "Rezervări și plăți",
    "body": "Linkurile către organizatori și platforme externe permit consultarea ofertelor sau rezervarea acolo unde furnizorul o oferă. Condițiile și plata rezervărilor externe se stabilesc direct cu organizatorul ori serviciul de bilete. Verifică prețul total, condițiile de acces și politica de anulare înainte de rezervare."
  },
  {
    "title": "Disponibilitate și contact",
    "body": "Platforma este în testare, iar conținutul și funcțiile pot evolua. Semnalează eventualele erori, date incorecte sau probleme de acces la contact@kidscityapp.ro. Documentul nu modifică drepturile legale obligatorii ale utilizatorilor. Politica de confidențialitate și informarea despre cookies sunt disponibile în centrul juridic."
  }
]} references={[]}/>;}
