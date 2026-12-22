export const dynamic = "force-dynamic";
export async function GET(){
 try {
  const res=await fetch("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=45.76&lon=21.23",{
   headers:{"User-Agent":"KidsCity/1.0 https://www.kidscityapp.ro/"},
   next:{revalidate:3600},signal:AbortSignal.timeout(6000)
  });
  if(!res.ok) throw Error();
  type Point={time:string;data:{instant:{details:{air_temperature:number;wind_speed:number}};next_1_hours?:{summary:{symbol_code:string};details:{precipitation_amount:number}}}};
  const series:Point[]=(await res.json()).properties.timeseries;
  const now=Date.now();
  const hours=series.filter(p=>Date.parse(p.time)<=now && Date.parse(p.time)>now-3600000);
  const point=hours[0];
  const next=point.data.next_1_hours;
  const {air_temperature:temp,wind_speed:wind}=point.data.instant.details;
  if(!next||!Number.isFinite(temp)||!Number.isFinite(wind)) throw Error();
  return Response.json({temp:Math.round(temp),wind,code:next.summary.symbol_code,wet:next.details.precipitation_amount>0,time:point.time},{headers:{"Cache-Control":"public, max-age=60, s-maxage=300"}});
 }catch{return Response.json(null,{headers:{"Cache-Control":"no-store"}})}
}
