"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

const categories = ["Ateliere","Spectacole","Cinema pentru copii","Concerte","Sport și mișcare","Tabere","Târguri și festivaluri","Alte evenimente"];
type Session = "loading" | "signed-in" | "guest" | "error";

export default function AddEventPage() {
  const [session, setSession] = useState<Session>("loading");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    createClient().auth.getUser().then(({data,error}) => {
      if (active) setSession(data.user ? "signed-in" : error && error.name !== "AuthSessionMissingError" ? "error" : "guest");
    }).catch(() => { if (active) setSession("error"); });
    return () => {active = false;};
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setError("");
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) || "").trim();
    const starts = value("starts_local");
    const ends = value("ends_local");
    if (ends && ends < starts) { setError("Data de final trebuie să fie după început."); return; }
    const source = value("source_url");
    if (source) {
      try { if (!["http:","https:"].includes(new URL(source).protocol)) throw new Error(); }
      catch { setError("Adaugă un link valid, începând cu https:// sau http://."); return; }
    }
    if (value("description").length < 10 || value("title").length < 3 || value("organizer").length < 2 || value("locality").length < 2 || value("venue").length < 2) {
      setError("Completează toate câmpurile obligatorii cu informații valide."); return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      const {data: {user}} = await supabase.auth.getUser();
      if (!user) { setSession("guest"); setError("Sesiunea a expirat. Autentifică-te din nou."); return; }
      const result = await supabase.from("kidscity_event_submissions").insert({
        title: value("title"), organizer: value("organizer"), locality: value("locality"),
        venue: value("venue"), category: value("category"), starts_local: starts, ends_local: ends || null,
        age_label: value("age_label") || null, price_label: value("price_label") || null,
        description: value("description") , source_url: source || null
      });
      if (result.error) {
        setError(result.error.code === "23505" ? "Ai trimis deja această propunere." : "Nu am putut salva propunerea. Verifică informațiile și data (maximum un an în viitor), apoi încearcă din nou.");
        return;
      }
      setSent(true);
    } catch { setError("Nu am putut salva propunerea. Încearcă din nou."); }
    finally { setBusy(false); }
  }

  return <main className="submit-event">
    <header className="site-header"><Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link><Link href="/evenimente">Calendar evenimente</Link></header>
    <div className="event-wrap">
      <Link className="back" href="/evenimente">← Înapoi la evenimente</Link>
      <h1>Adaugă un eveniment</h1>
      <p className="intro">Organizezi o activitate pentru copii sau familii? Trimite-ne detaliile pentru verificare și includere în calendarul KidsCity.</p>
      {sent ? <section className="event-card" role="status" aria-live="polite">
        <h2>Mulțumim! Am primit propunerea.</h2><p>Evenimentul va fi analizat înainte de publicare. Nu este încă vizibil în calendar.</p>
        <div className="actions"><Link className="event-primary" href="/evenimente">Vezi calendarul</Link><button className="event-secondary" type="button" onClick={()=>{setSent(false);setError("");}}>Adaugă alt eveniment</button></div>
      </section> : <>
        {session !== "signed-in" && <section className="auth-notice">
          {session === "loading" ? <p role="status">Verificăm sesiunea...</p> : session === "error" ? <p>Nu am putut verifica sesiunea. Reîncarcă pagina sau conectează-te din nou.</p> : <p><strong>Pentru a trimite formularul, intră în cont.</strong> După autentificare, revino la această pagină.</p>}
          {session !== "loading" && <div className="actions"><Link className="event-primary" href="/autentificare">Intră în cont</Link><Link className="event-secondary" href="/inscriere">Creează cont</Link></div>}
          <p>Preferi emailul? <a href="mailto:contact@kidscityapp.ro?subject=Propunere%20eveniment%20KidsCity">contact@kidscityapp.ro</a></p>
        </section>}
        <form className="event-card event-form" onSubmit={submit}>
          <p className="required-note">Câmpurile marcate cu * sunt obligatorii.</p>
          <label>Titlul evenimentului *<input name="title" placeholder="Ex. Atelier de pictură pentru copii" required minLength={3} maxLength={120}/></label>
          <label>Organizatorul *<input name="organizer" placeholder="Numele organizației" required minLength={2} maxLength={120}/></label>
          <div className="event-grid"><label>Localitatea *<input name="locality" placeholder="Ex. Timișoara" required minLength={2} maxLength={100}/></label><label>Locația / adresa *<input name="venue" placeholder="Locul desfășurării" required minLength={2} maxLength={180}/></label></div>
          <label>Categoria *<select name="category" defaultValue="" required><option value="" disabled>Alege o categorie</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          <div className="event-grid"><label>Începe la *<input name="starts_local" type="datetime-local" required/></label><label>Se încheie la (opțional)<input name="ends_local" type="datetime-local"/></label></div>
          <p className="required-note">Introdu ora locală din România.</p>
          <div className="event-grid"><label>Vârsta recomandată<input name="age_label" placeholder="Ex. 4–10 ani" maxLength={80}/></label><label>Preț / acces<input name="price_label" placeholder="Ex. Gratuit sau 40 lei" maxLength={120}/></label></div>
          <label>Descriere *<textarea name="description" rows={4} minLength={10} maxLength={1200} required placeholder="Ce vor face copiii? Ce trebuie să știe părinții?"/></label>
          <label>Link oficial / înscrieri (opțional)<input name="source_url" type="url" maxLength={500} placeholder="https://..."/></label>
          <p className="required-note">Trimite doar informații destinate publicului, fără date personale despre copii. Propunerea și contul asociat sunt utilizate pentru verificare. <Link href="/confidentialitate">Confidențialitate</Link>.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="event-primary submit-button" disabled={busy || session !== "signed-in"}>{busy ? "Se trimite..." : "Trimite spre verificare"}</button>
        </form></>}
    </div>
    <style jsx>{`
      .submit-event{min-height:100vh;background:#fffaf4;color:#29243c;padding-bottom:48px}
      .event-wrap{max-width:760px;margin:0 auto;padding:28px 18px}
      .event-wrap h1{font-size:clamp(28px,5vw,40px);line-height:1.15;margin:20px 0 12px}
      .intro{color:#5d586c;font-size:17px;line-height:1.55;margin-bottom:24px}
      .back,.event-wrap a{color:#6041b8;font-weight:650}
      .event-card,.auth-notice{background:white;border:1px solid #e8dfef;border-radius:20px;padding:clamp(18px,4vw,30px);box-shadow:0 10px 32px rgba(62,34,91,.06)}
      .auth-notice{margin-bottom:20px;background:#f4efff}.auth-notice p{margin:0 0 14px;line-height:1.5}.auth-notice p:last-child{margin:14px 0 0}
      .event-form{display:grid;gap:18px}.event-form label{display:grid;gap:7px;min-width:0;font-size:14px;font-weight:700}
      .event-form input,.event-form select,.event-form textarea{box-sizing:border-box;width:100%;min-width:0;background:#fff;border:1px solid #d5ccdf;border-radius:10px;padding:12px;font:inherit;font-weight:400;font-size:16px;color:#29243c}
      .event-form input:focus,.event-form select:focus,.event-form textarea:focus{outline:2px solid #7456d8;outline-offset:1px}.event-form textarea{resize:vertical}
      .event-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
      .required-note{font-size:13px;font-weight:400;color:#655e72;line-height:1.5;margin:0}.form-error{color:#9c1b35;background:#fff0f2;border-radius:10px;padding:12px;margin:0}
      .actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}
      .event-wrap :global(.event-primary),.event-primary{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;background:#6242c2;color:white;border:0;border-radius:12px;font:inherit;font-weight:750;padding:12px 20px;min-height:44px;cursor:pointer}
      .event-wrap :global(.event-secondary),.event-secondary{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border:1px solid #c8b9ed;border-radius:12px;background:white;color:#6041b8;padding:11px 18px;min-height:44px;font:inherit;font-weight:650;cursor:pointer}
      .event-primary:disabled{opacity:.55;cursor:not-allowed}.submit-button{width:100%;margin-top:5px}
      @media(max-width:580px){.event-grid{grid-template-columns:1fr}.event-wrap{padding-top:20px}}
    `}</style>
  </main>;
}
