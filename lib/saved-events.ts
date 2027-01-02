export type SavedEvent={id:string;title:string;starts_at:string;locality:string};
export function parseSaved(raw:string):SavedEvent[]{
 const rows:unknown=JSON.parse(raw);
 if(!Array.isArray(rows))throw Error("Invalid saved events");
 return rows.filter(e=>e&&typeof e.id==="string"&&typeof e.title==="string"&&typeof e.locality==="string"&&typeof e.starts_at==="string"&&Number.isFinite(Date.parse(e.starts_at))).sort((a,b)=>Date.parse(a.starts_at)-Date.parse(b.starts_at));
}
export function eventLink(e:SavedEvent){
 const date=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Bucharest"}).format(new Date(e.starts_at));
 return "/evenimente?date="+date+"&event="+encodeURIComponent(e.id);
}
