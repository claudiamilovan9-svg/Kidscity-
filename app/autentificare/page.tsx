"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [googleLoading, setGoogleLoading] = useState(false);
  const [resending,setResending]=useState(false);
  const [resendNotice,setResendNotice]=useState("");
  const [resendUntil,setResendUntil]=useState(0);
  async function resendConfirmation(){
    if(resending||Date.now()<resendUntil)return;
    setResendNotice("");
    if(!/^\S+@\S+\.\S+$/.test(email.trim())){setResendNotice("Introdu o adresă de email validă.");return;}
    setResending(true);
    try {
      const supabase=createClient();
      const {error}=await supabase.auth.resend({type:"signup",email:email.trim(),options:{emailRedirectTo:new URL("/auth/confirm?next=%2Fcont",window.location.origin).toString()}});
      if(error)throw error;
      setResendNotice("Dacă adresa are un cont neconfirmat, vei primi un email de confirmare. Verifică și Spam/Junk.");
    } catch {setResendNotice("Nu am putut retrimite acum. Verifică adresa și încearcă din nou peste un minut.");}
    finally {setResending(false);setResendUntil(Date.now()+60000);window.setTimeout(()=>setResendUntil(0),60000);}
  }


  const [resetMessage,setResetMessage]=useState("");
  const [resetLoading,setResetLoading]=useState(false);
  async function handleReset(){
    setError("");setResetMessage("");
    if(!email.trim()||!/^\S+@\S+\.\S+$/.test(email.trim())){setError("Introdu adresa de email pentru resetarea parolei.");return;}
    setResetLoading(true);
    try{
      const supabase=createClient();
      const redirectTo=new URL("/auth/callback?next=/resetare-parola",window.location.origin).toString();
      const {error}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo});
      if(error)throw error;
      setResetMessage("Dacă adresa este asociată unui cont, vei primi un link pentru stabilirea parolei. Verifică și folderul Spam.");
    }catch{setResetMessage("Dacă adresa este asociată unui cont, verifică emailul. Dacă nu primești linkul, încearcă mai târziu.");}finally{setResetLoading(false);}
  }
  async function handleGoogle() {
    setError("");
    setGoogleLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: new URL("/auth/callback", window.location.origin).toString() },
      });
      if (error) throw error;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conectarea cu Google nu a reușit.");
      setGoogleLoading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push("/cont");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error && /email not confirmed/i.test(err.message) ? "Adresa de email nu este confirmată. Verifică și Spam sau retrimite emailul de confirmare." : err instanceof Error && err.message === "Invalid login credentials" ? "Email sau parolă incorectă. Poți folosi Ai uitat parola?" : "Autentificarea nu a reușit.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link>
      <section className="auth-card">
        <span className="eyebrow">BINE AI REVENIT</span>
        <h1>Intră în contul tău</h1>
        <p>Continuă să descoperi activități frumoase pentru copilul tău.</p>
        <button type="button" className="button auth-submit" onClick={handleGoogle} disabled={loading || googleLoading}>{googleLoading ? "Se deschide Google..." : "Continuă cu Google"}</button>
        <p className="auth-switch">sau conectează-te cu email și parolă</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="adresa@email.ro" /></label>
          <label>Parolă<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Parola ta" /></label>
          <button type="button" className="back-home" onClick={handleReset} disabled={resetLoading||loading||googleLoading}>{resetLoading?"Se trimite…":"Ai uitat parola?"}</button>
          {resetMessage && <p role="status">{resetMessage}</p>}
          {error && <p className="form-error">{error}</p>}
          <button className="button auth-submit" disabled={loading || googleLoading}>{loading ? "Se verifică..." : "Intră în cont"}</button>
        </form>
        <div style={{borderRadius:12,background:"#f5f2ff",padding:12,fontSize:14}}>
            <p style={{margin:"0 0 8px"}}>📩 Nu găsești emailul de confirmare? Verifică și folderul Spam/Junk (mesaje nedorite).</p>
            <button type="button" className="back-home" onClick={resendConfirmation} disabled={resending||!!resendUntil||loading||googleLoading}>{resending?"Se retrimite…":resendUntil?"Poți retrimite peste un minut":"Retrimite emailul de confirmare"}</button>
            {resendNotice&&<p role="status" style={{margin:"8px 0 0"}}>{resendNotice}</p>}
          </div>
        <p className="auth-switch">Nu ai încă un cont? <Link href="/inscriere">Creează unul</Link></p>
        <Link className="back-home" href="/">← Înapoi la KidsCity</Link>
      </section>
    </main>
  );
}