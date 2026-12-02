"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import type {User} from "@supabase/supabase-js";
import {createClient} from "@/lib/supabase/client";
import LocalText from "@/components/local-text";
export default function HeaderAccount(){
 const [user,setUser]=useState<User|null>(null);
 const [ready,setReady]=useState(false);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 const router=useRouter();
 useEffect(()=>{const db=createClient();const {data:{subscription}}=db.auth.onAuthStateChange((_event,session)=>{setUser(session?.user??null);setReady(true);});return()=>subscription.unsubscribe();},[]);
 async function logout(){setBusy(true);setError("");try{const {error}=await createClient().auth.signOut();if(error)throw error;router.replace("/");router.refresh();}catch{setError("Deconectarea nu a reușit.");}finally{setBusy(false);}}
 if(!ready)return <div className="header-actions" aria-busy="true"/>;
 const name=user?[user.user_metadata?.full_name,user.user_metadata?.name,user.email?.split("@")[0]].find(v=>typeof v==="string"&&v.trim())||"Contul meu":"";
 return <div className="header-actions" style={{minWidth:0,flexWrap:"wrap"}}>{user?<><Link className="login-link" href="/cont" aria-label="Contul meu" style={{maxWidth:150,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>👤 {name}</Link><button className="button button-small" type="button" disabled={busy} onClick={logout}>Ieșire</button>{error&&<small role="alert">{error}</small>}</>:<><Link className="login-link" href="/autentificare"><LocalText>Intră în cont</LocalText></Link><Link className="button button-small" href="/inscriere"><LocalText>Creează cont</LocalText></Link></>}</div>;
}
