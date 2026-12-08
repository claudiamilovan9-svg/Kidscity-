import {NextRequest, NextResponse} from "next/server";
export const dynamic = "force-dynamic";
const profiles = ["driving-car","foot-walking","cycling-regular"];
const reply=(body:unknown,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
const valid=(p:unknown):p is [number,number]=>Array.isArray(p)&&p.length===2&&p.every(v=>typeof v==="number"&&Number.isFinite(v))&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90;
export async function POST(req:NextRequest){
 const key=process.env.ORS_API_KEY;
 if(!key)return reply({error:"Rutarea în KidsCity nu este încă activată. Poți folosi Google Maps sau Waze."},503);
 if(req.headers.get("origin")!==req.nextUrl.origin && req.headers.get("origin")!=="https://kidscityapp.ro")return reply({error:"Cerere nepermisă."},403);
 try{
 const {origin,destination,profile}=await req.json();
 if(!valid(origin)||!valid(destination)||!profiles.includes(profile))return reply({error:"Date de traseu invalide."},400);
 const r=await fetch("https://api.heigit.org/openrouteservice/v2/directions/"+profile+"/geojson",{method:"POST",headers:{Authorization:key,"Content-Type":"application/json"},body:JSON.stringify({coordinates:[origin,destination],instructions:false}),signal:AbortSignal.timeout(10000),cache:"no-store"});
 if(!r.ok)return reply({error:"Traseul nu este disponibil momentan. Folosește Google Maps sau Waze."},503);
 const data=await r.json(),feature=data.features?.[0],coords=feature?.geometry?.coordinates,summary=feature?.properties?.summary;
 if(feature?.geometry?.type!=="LineString"||!Array.isArray(coords)||coords.length<2||!coords.every(valid)||!Number.isFinite(summary?.distance)||!Number.isFinite(summary?.duration))return reply({error:"Nu am găsit un traseu valid."},502);
 return reply({points:coords.map(([lon,lat]:[number,number])=>({lat,lon})),distance:summary.distance,duration:summary.duration});
 }catch{return reply({error:"Traseul nu este disponibil momentan. Folosește Google Maps sau Waze."},503);}
}
