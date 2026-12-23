"use client";
import {useState} from "react";

export default function Money({rate,date,source}:{rate:number,date:string,source:string}){
 const [value,setValue]=useState("100");
 const [reverse,setReverse]=useState(false);
 const amount=Number(value.trim().replace(",","."));
 const result=reverse?amount/rate:amount*rate;
 const from=reverse?"RSD":"RON",to=reverse?"RON":"RSD";
 return <article id="novac" style={{background:"#e1f6ed"}}>
   <small>PUTNI BUDŽET</small><h2>Leji i dinari</h2>
   <label>Iznos u {from}<input inputMode="decimal" value={value} onChange={e=>setValue(e.target.value)} style={{display:"block",width:"100%",fontSize:20,padding:10,border:"1px solid #72897e",borderRadius:12}}/></label>
   <output aria-live="polite" style={{fontSize:24,fontWeight:800,overflowWrap:"anywhere",maxWidth:"100%"}}>{/^\d+([.,]\d*)?$/.test(value.trim())&&Number.isFinite(result)? "≈ "+result.toLocaleString("sr-Latn-RS",{maximumFractionDigits:2})+" "+to:"Unesite iznos"}</output>
   <button type="button" onClick={()=>setReverse(!reverse)}>⇄ {to} → {from}</button>
   <p>1 RON ≈ {rate.toFixed(4).replace(".",",")} RSD · {source}, {date.split("-").reverse().join(".")}. Informativni kurs. Banka ili menjačnica može primeniti drugi kurs.</p>
 </article>
}

export function PrintGuideButton(){return <button type="button" onClick={()=>window.print()}>Odštampaj QR / Sačuvaj PDF</button>}
