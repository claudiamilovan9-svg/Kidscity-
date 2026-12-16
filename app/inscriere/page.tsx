"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const [googleLoading, setGoogleLoading] = useState(false);
  const [otp,setOtp]=useState("");
  const [otpBusy,setOtpBusy]=useState(false);
  const [otpMessage,setOtpMessage]=useState("");
  async function verifyCode(){
    if(otpBusy||!/^\d{6}$/.test(otp)||!/^\S+@\S+\.\S+$/.test(email.trim()))return;
    setOtpBusy(true);setOtpMessage("");
    try{
      const {data,error}=await createClient().auth.verifyOtp({email:email.trim(),token:otp,type:"email"});
      if(error||!data.session)throw new Error("invalid");
      router.replace("/cont");router.refresh();
    }catch{setOtpMessage("Codul nu este valid sau a expirat. Folosește codul din cel mai recent email ori retrimite confirmarea.");}
    finally{setOtpBusy(false);}
  }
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
    setNotice("");
    setLoading(true);
    try {
      const supabase = createClient();
      const emailRedirectTo = new URL(
        "/auth/confirm?next=%2Fcont",
        window.location.origin
      ).toString();

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name, role: "parent" },
          emailRedirectTo
        }
      });
      if (error) throw error;
      if (data.session) {
        router.push("/cont");
        router.refresh();
      } else {
        setNotice("Contul a fost creat. Verifică emailul și deschide linkul de confirmare. Te va conecta în KidsCity chiar dacă deschizi mesajul pe alt dispozitiv.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Înregistrarea nu a reușit.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <Link className="brand" href="/"><span className="brand-mark">K</span><span>kids<span className="brand-city">city</span><small>CREȘTEM ÎMPREUNĂ</small></span></Link>
      <section className="auth-card">
        <span className="eyebrow">BUN VENIT ÎN COMUNITATE</span>
        <h1>Creează un cont</h1>
        <p>Începe cu un cont de părinte. Profilurile de furnizor vor avea un proces separat de verificare.</p>
        <p style={{fontSize:13}}>Înainte să creezi un cont, consultă <Link href="/confidentialitate">informarea despre confidențialitate</Link> și <Link href="/termeni-si-conditii">condițiile de utilizare în curs de validare</Link>.</p>
        <button type="button" className="button auth-submit" onClick={handleGoogle} disabled={loading || googleLoading}>{googleLoading ? "Se deschide Google..." : "Continuă cu Google"}</button>
        <p className="auth-switch">sau creează un cont cu email și parolă</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>Numele tău<input required value={name} onChange={e => setName(e.target.value)} placeholder="Nume și prenume" autoComplete="name" /></label>
          <label>Email<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="adresa@email.ro" autoComplete="email" /></label>
          <label>Parolă<input type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 8 caractere" autoComplete="new-password" /></label>
          {error && <p className="form-error">{error}</p>}
          {notice && <p className="form-notice">{notice}</p>}
          <button className="button auth-submit" disabled={loading || googleLoading}>{loading ? "Se creează contul..." : "Creează cont de părinte"}</button>
        </form>
        <div style={{borderRadius:12,background:"#f5f2ff",padding:12,fontSize:14}}>
            <p style={{margin:"0 0 8px"}}>📩 Nu găsești emailul de confirmare? Verifică și folderul Spam/Junk. Dacă mesajul este acolo, marchează-l „Nu este spam”, mută-l în Inbox și deschide cel mai recent email.</p>
            <button type="button" className="back-home" onClick={resendConfirmation} disabled={resending||!!resendUntil||loading||googleLoading}>{resending?"Se retrimite…":resendUntil?"Poți retrimite peste un minut":"Retrimite emailul de confirmare"}</button>
            {resendNotice&&<p role="status" style={{margin:"8px 0 0"}}>{resendNotice}</p>}
            <details style={{marginTop:12}}><summary style={{cursor:"pointer",fontWeight:700}}>Ai primit un cod de confirmare?</summary>
            <p>Introdu adresa de email în câmpul de mai sus și codul de 6 cifre, dacă apare în email.</p>
            <label>Cod de confirmare<input aria-label="Cod de confirmare" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,""))} style={{width:"100%",padding:10,border:"1px solid #d6cbed",borderRadius:10}}/></label>
            <button type="button" className="button auth-submit" onClick={verifyCode} disabled={otpBusy||otp.length!==6||!email.trim()}>{otpBusy?"Se verifică…":"Confirmă codul"}</button>
            {otpMessage&&<p role="status">{otpMessage}</p>}</details>
          </div>
        <p className="auth-switch">Ai deja cont? <Link href="/autentificare">Intră în cont</Link></p>
        <Link className="back-home" href="/">← Înapoi la KidsCity</Link>
      </section>
    </main>
  );
}
