"use client";
import {useState} from "react";
const tasks=["Dansează","Fă o poză","Cântă","Sari","Mimează","Pune o dorință","Spune o glumă","Salută un prieten","Dăruiește un desen"];
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export default function Bingo(){
 const [done,setDone]=useState<number[]>([]);
 const win=lines.find(line=>line.every(i=>done.includes(i)));
 return <section id="bingo" style={{scrollMarginTop:250,background:"#322064",padding:16,borderRadius:24,color:"white",marginBlock:24}}>
 <h2 style={{color:"white"}}>Bingo de Revelion</h2>
 <p style={{color:"white"}}>Pe rând, alegeți o provocare. După ce o faceți, apăsați pe pătrățel. Trei pe o linie, coloană sau diagonală înseamnă bingo!</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,1fr))",gap:6}}>
 {tasks.map((task,i)=><button type="button" key={task} aria-pressed={done.includes(i)} onClick={()=>setDone(old=>old.includes(i)?old.filter(n=>n!==i):[...old,i])} style={{padding:5,minHeight:84,fontSize:15,fontWeight:700,overflowWrap:"anywhere",border:0,borderRadius:14,background:win?.includes(i)?"#ffdb68":done.includes(i)?"#81ebce":"#faf7ff",color:"#26174b",cursor:"pointer"}}>{done.includes(i)?"✓ ":""}{task}</button>)}
 </div>
 <p role="status" style={{color:"white"}}>{win?"🎉 Bingo! Alegeți împreună următoarea melodie.":done.length+" din 9 provocări"}</p>
 <button type="button" onClick={()=>setDone([])} style={{borderRadius:18,background:"white",color:"#322064",padding:12,border:0,cursor:"pointer"}}>Jucați din nou</button>
 </section>
}