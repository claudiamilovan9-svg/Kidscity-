"use client";
import {useEffect,useRef,useState} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const Calendar = dynamic(() => import("@/components/events-calendar"), {ssr:false,loading:()=> <p role="status">Se încarcă evenimentele…</p>});
const Directory = dynamic(() => import("@/components/activity-directory"), {ssr:false,loading:()=> <p role="status">Se încarcă activitățile…</p>});

export default function DeferredHomeSection({kind}:{kind:"calendar"|"directory"}){
  const ref=useRef<HTMLDivElement>(null);
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    if(ready)return;
    if(!ref.current || !("IntersectionObserver" in window)){setReady(true);return;}
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){setReady(true);observer.disconnect();}
    },{rootMargin:"600px 0px"});
    observer.observe(ref.current);
    return ()=>observer.disconnect();
  },[ready]);
  const calendar=kind==="calendar";
  return <div ref={ref}>{ready?(calendar?<Calendar compact/>:<Directory compact/>):<section className="section" style={{minHeight:240}}><h2>{calendar?"Evenimente pentru copii":"Cursuri și activități pentru copii"}</h2><p>{calendar?"Descoperă calendarul KidsCity.":"Explorează catalogul KidsCity."}</p><button type="button" className="button" onClick={()=>setReady(true)}>Încarcă {calendar?"evenimentele":"activitățile"}</button>{" "}<Link href={calendar?"/evenimente":"/activitati"}>Vezi pagina completă →</Link></section>}</div>;
}
