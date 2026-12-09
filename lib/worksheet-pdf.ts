type Pack={grade:string;subject:string;tasks:string[][]};
const encoder=new TextEncoder();
export function pdfFromImages(images:Uint8Array[]):Blob{
 const chunks:Uint8Array[]=[],offsets=[0];let length=0;
 const push=(v:string|Uint8Array)=>{const bytes=typeof v==="string"?encoder.encode(v):v;chunks.push(bytes);length+=bytes.length;};
 const obj=(id:number,parts:(string|Uint8Array)[])=>{offsets[id]=length;push(id+" 0 obj\n");parts.forEach(push);push("\nendobj\n");};
 push("%PDF-1.4\n");obj(1,["<< /Type /Catalog /Pages 2 0 R >>"]);
 obj(2,["<< /Type /Pages /Count "+images.length+" /Kids ["+images.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"] >>"]);
 images.forEach((img,i)=>{const p=3+i*3,stream="q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n";obj(p,["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 "+(p+1)+" 0 R >> >> /Contents "+(p+2)+" 0 R >>"]);obj(p+1,["<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.length+" >>\nstream\n",img,"\nendstream"]);obj(p+2,["<< /Length "+encoder.encode(stream).length+" >>\nstream\n",stream,"endstream"]);});
 const xref=length;push("xref\n0 "+offsets.length+"\n0000000000 65535 f \n");for(let i=1;i<offsets.length;i++)push(String(offsets[i]).padStart(10,"0")+" 00000 n \n");push("trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF");
 return new Blob(chunks.map(x=>new Uint8Array(x).buffer),{type:"application/pdf"});
}
export function worksheetPdf(pack:Pack,answers=false):Blob{
 const perPage=answers?9:5,pages=Math.ceil(pack.tasks.length/perPage),images:Uint8Array[]=[];
 for(let page=0;page<pages;page++){
 const canvas=document.createElement("canvas");canvas.width=1240;canvas.height=1754;const ctx=canvas.getContext("2d");if(!ctx)throw Error("PDF indisponibil");
 ctx.fillStyle="#fff";ctx.fillRect(0,0,1240,1754);
 const text=(s:string,x:number,y:number,size:number,color="#263047",bold=false)=>{ctx.font=(bold?"700 ":"400 ")+size+"px Arial, sans-serif";ctx.fillStyle=color;ctx.fillText(s,x,y);};
 const wrap=(s:string,x:number,y:number,max:number,size:number)=>{ctx.font="400 "+size+"px Arial, sans-serif";ctx.fillStyle="#263047";let line="";for(const word of s.split(/\s+/)){const next=line?line+" "+word:word;if(ctx.measureText(next).width>max&&line){ctx.fillText(line,x,y);y+=size*1.35;line=word;}else line=next;}if(line)ctx.fillText(line,x,y);return y+size*1.35;};
 ctx.fillStyle="#7257d8";ctx.fillRect(80,78,1080,12);text("KidsCity",80,155,48,"#7257d8",true);text(answers?"BAREM PENTRU PĂRINTE":"FIȘĂ DE LUCRU",80,210,28,"#7257d8",true);
 const headerEnd=wrap(pack.subject+" · "+pack.grade,80,265,1080,36);
 text(answers?"Răspunsuri orientative":"Nume: _________________________    Data: ____________",80,headerEnd+40,28);
 let y=headerEnd+110;
 pack.tasks.slice(page*perPage,(page+1)*perPage).forEach(([q,a],i)=>{const n=page*perPage+i+1;text(String(n).padStart(2,"0"),80,y,30,"#7257d8",true);const end=wrap(answers?a:q,155,y,990,32);if(!answers){ctx.strokeStyle="#c8c4d2";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(155,end+37);ctx.lineTo(1150,end+37);ctx.moveTo(155,end+90);ctx.lineTo(1150,end+90);ctx.stroke();}y=Math.max(y+(answers?125:225),end+(answers?38:120));});
 ctx.strokeStyle="#ded9e7";ctx.beginPath();ctx.moveTo(80,1643);ctx.lineTo(1160,1643);ctx.stroke();text("kidscityapp.ro · Exerciții originale",80,1690,24,"#645a74");text((page+1)+" / "+pages,1060,1690,24,"#645a74");
 const binary=atob(canvas.toDataURL("image/jpeg",0.92).split(",")[1]);images.push(Uint8Array.from(binary,c=>c.charCodeAt(0)));canvas.width=0;canvas.height=0;
 }
 return pdfFromImages(images);
}
