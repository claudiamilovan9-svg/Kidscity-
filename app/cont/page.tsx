"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AccountPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [provider, setProvider] = useState<{ business_name: string; status: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [eventModerator, setEventModerator] = useState(false);

  useEffect(() => {
    async function loadAccount() {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        router.replace("/autentificare");
        return;
      }
      setEmail(data.user.email ?? "");
      const { data: providerData } = await supabase
        .from("provider_profiles")
        .select("business_name,status")
        .eq("owner_id", data.user.id)
        .maybeSingle();
      if (providerData) setProvider(providerData);
      const {data:moderator} = await supabase.from("kidscity_event_moderators").select("user_id").eq("user_id",data.user.id).maybeSingle();
      setEventModerator(!!moderator);
      setLoading(false);
    }
    loadAccount();
  }, [router]);

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/");
    router.refresh();
  }

  if (loading) return <main className="auth-shell"><p>Se încarcă profilul...</p></main>;

  return (
    <main className="auth-shell">
      <Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link>
      <section className="auth-card">
        <span className="eyebrow">CONTUL MEU</span>
        <h1>Bine ai venit!</h1>
        <p>Ești autentificat cu <strong>{email}</strong>.</p>
        {provider ? (
          <div className="account-placeholder">
            <h2>Profil furnizor: {provider.business_name}</h2>
            <p>{provider.status === "pending" ? "Solicitarea ta este în așteptarea verificării KidsCity. Profilul și activitățile propuse nu sunt încă publice." : provider.status === "approved" ? "Profilul tău de furnizor este aprobat." : provider.status === "rejected" ? "Solicitarea necesită actualizări. Te vom contacta cu detalii." : "Profilul tău de furnizor este momentan suspendat."}</p>
          </div>
        ) : (
          <div className="account-placeholder">
            <h2>Profilul de părinte</h2>
            <p>Favoritele tale sunt disponibile în cont. Profilurile copiilor și solicitările de rezervare vor fi adăugate ulterior.</p>
            <Link href="/pentru-furnizori/inscriere">Ești furnizor? Creează un profil KidsCity</Link>
          </div>
        )}
        <Link href="/aniversari/planificator" className="party-cta"><span aria-hidden="true">🎂</span><div><strong>Petrecerea copilului meu</strong><small>Deschide planul privat de aniversare</small></div><b aria-hidden="true">→</b></Link>
        <Link href="/calendar-familie" className="party-cta"><span aria-hidden="true">📅</span><div><strong>Familia mea – Calendar comun</strong><small>Invită părinții și organizează programul copiilor</small></div><b aria-hidden="true">→</b></Link>
        {eventModerator && <Link href="/administrare/evenimente" className="party-cta"><span aria-hidden="true">✓</span><div><strong>Moderare evenimente</strong><small>Verifică propunerile organizatorilor</small></div><b aria-hidden="true">→</b></Link>}
        <Link href="/favorite" className="text-link">❤️ Favoritele mele</Link>
        <Link href="/activitati" className="button auth-submit">Descoperă activități</Link>
        <p style={{fontSize:13}}><Link href="/confidentialitate">Confidențialitate și drepturile tale</Link> · <a href="mailto:contact@kidscityapp.ro?subject=Solicitare%20privind%20datele%20contului%20KidsCity">Solicită accesul sau ștergerea datelor contului</a>.</p>
        <button className="back-home signout-button" onClick={signOut}>Ieșire din cont</button>
      </section>
    </main>
  );
}
