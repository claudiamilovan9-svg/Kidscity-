"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {createClient} from "@supabase/supabase-js";
type Entry={id:string;activity_title:string;provider_name:string;price_label:string};
export default function HomeActivityPreview(){
 const [rows,setRows]=useState<Entry[]>([]);
 const [total,setTotal]=useState<number|null>(null);
 const [loading,setLoading]=useState(true);
 const [failed,setFailed]=useState(false);
 useEffect(()=>{let active=true;
 const db=createClient("https://nwjbqulxdzjsswrbkbsh.supabase.co","sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r",{auth:{persistSession:false,autoRefreshToken:false,storageKey:"kc-public-preview"}});
 async function load(){try{const {data,count,error}=await db.from("activity_catalog_entries").select("id,activity_title,provider_name,price_label",{count:"exact"}).eq("is_visible",true).neq("listing_status","closed").order("last_checked_at",{ascending:false}).order("id").limit(12);if(error)throw error;if(active){setRows(data??[]);setTotal(count);}}catch{if(active)setFailed(true);}finally{if(active)setLoading(false);}}
 void load();return()=>{active=false;};},[]);
 return <section className="section" id="catalog-activitati"><h2>Cursuri și activități</h2><p aria-live="polite">{loading?"Se încarcă activitățile…":failed?"Catalogul este disponibil în pagina dedicată.":total===null?"Descoperă activitățile":total+" activități disponibile · afișăm "+rows.length}</p><div className="activity-grid">{rows.map(row=><article key={row.id} className="activity-card"><div className="activity-card-body"><span className="activity-provider">{row.provider_name}</span><h3>{row.activity_title}</h3><strong>{row.price_label}</strong><Link href={"/activitati?q="+encodeURIComponent(row.activity_title)}>Vezi în catalog →</Link></div></article>)}</div><div className="directory-more"><Link className="button" href="/activitati">Vezi toate activitățile →</Link></div></section>;
}
