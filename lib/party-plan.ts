export const budgetCategories=["Locație","Mâncare și băuturi","Tort și dulciuri","Animatori și activități","Decoruri","Invitații și cadouri","Alte cheltuieli"] as const;
export const checklist=["Alege data și ora","Stabilește bugetul","Alege locația","Pregătește lista invitaților","Trimite invitațiile","Comandă tortul","Alege activitățile și animatorii","Pregătește decorurile","Confirmă participanții și meniul","Pregătește lucrurile pentru ziua petrecerii"];
export const ageThemes=[
 {label:"1–3 ani",themes:["Animăluțe","Curcubeu pastel","Pădure fermecată","Baloane colorate"]},
 {label:"4–6 ani",themes:["Dinozauri","Unicorn și curcubeu","Pirați și comori","Micii exploratori"]},
 {label:"7–9 ani",themes:["Spațiu cosmic","Laborator de știință","Sport și energie","Detectivi"]},
 {label:"10–12 ani",themes:["Gaming","Atelier creativ","Petrecere neon","Aventură și mister"]},
 {label:"13+ ani",themes:["Cinema","Karaoke","Festival de culori","Seară cu jocuri"]},
];
export const palettes=[{name:"Curcubeu",bg:"#fff1e0",ink:"#593b8f",accent:"#f29c73",secondary:"#d5b9f4"},{name:"Cosmos",bg:"#201d49",ink:"#fff7e2",accent:"#e6aef3",secondary:"#8276e3"},{name:"Natură",bg:"#e9f4e3",ink:"#285a44",accent:"#f4c778",secondary:"#9bcaa7"},{name:"Confetti",bg:"#fce4f0",ink:"#763a66",accent:"#fc9e83",secondary:"#bba9ed"}];
export type Guest={name:string;status:"Aștept"|"Confirmat"|"Nu vine"};
export const rateKeys=["base","included","extra","adult"] as const;
export type Rates=Record<typeof rateKeys[number],number>;
export type Plan={offer?:string;weekday?:boolean;kibo?:boolean;rates:Rates;autoPrice:boolean;services:Record<string,string>;name:string;age:string;date:string;time:string;place:string;theme:string;limit:number;children:number;adults:number;budget:{planned:number;actual:number}[];done:boolean[];guests:Guest[];shopping:{name:string;done:boolean}[];palette:number;message:string;cardMode:"invite"|"greeting";greeting:string;};
export const initialPlan=():Plan=>({rates:{base:0,included:0,extra:0,adult:0},autoPrice:false,services:{},name:"",age:"",date:"",time:"",place:"",theme:"",limit:0,children:0,adults:0,budget:budgetCategories.map(()=>({planned:0,actual:0})),done:checklist.map(()=>false),guests:[],shopping:[],palette:0,message:"Te așteptăm cu drag să sărbătorim împreună!",cardMode:"invite",greeting:"La mulți ani! Îți dorim o zi plină de zâmbete, bucurie și surprize frumoase!"});
export function amount(v:unknown,max=1000000){return typeof v==="number"&&Number.isFinite(v)?Math.min(max,Math.max(0,Math.round(v*100)/100)):0;}
function str(v:unknown,max:number){return typeof v==="string"?v.slice(0,max):"";}
export function restorePlan(input:unknown):Plan{
 const p=(input&&typeof input==="object"?input:{}) as Partial<Plan>;const d=initialPlan();
 return {...d,offer:str(p.offer,100),weekday:p.weekday===true,kibo:p.kibo===true,
 rates:{base:amount(p.rates?.base),included:Math.floor(amount(p.rates?.included,500)),extra:amount(p.rates?.extra),adult:amount(p.rates?.adult)},
 autoPrice:p.autoPrice===true && !!p.rates,
 services:Object.fromEntries(["torturi","animatori","decoruri","fotografi"].filter(k=>!!str(p.services?.[k],120)).map(k=>[k,str(p.services?.[k],120)])),
 name:str(p.name,60),age:str(p.age,2),date:str(p.date,10),time:str(p.time,5),place:str(p.place,120),theme:str(p.theme,80),limit:amount(p.limit),children:Math.round(amount(p.children,500)),adults:Math.round(amount(p.adults,500)),budget:budgetCategories.map((_,i)=>({planned:amount(p.budget?.[i]?.planned),actual:amount(p.budget?.[i]?.actual)})),done:checklist.map((_,i)=>p.done?.[i]===true),guests:Array.isArray(p.guests)?p.guests.slice(0,100).filter(g=>g&&typeof g==="object").map(g=>({name:str(g.name,60),status:g.status==="Confirmat"||g.status==="Nu vine"?g.status:"Aștept"})):[],shopping:Array.isArray(p.shopping)?p.shopping.slice(0,100).filter(s=>s&&typeof s==="object").map(s=>({name:str(s.name,80),done:s.done===true})):[],palette:typeof p.palette==="number"&&Number.isInteger(p.palette)&&p.palette>=0&&p.palette<palettes.length?p.palette:0,message:typeof p.message==="string"?str(p.message,220):d.message,cardMode:p.cardMode==="greeting"?"greeting":"invite",greeting:typeof p.greeting==="string"?str(p.greeting,220):d.greeting};
}
export function displayDate(date:string){if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return "";const d=new Date(date+"T12:00:00");return Number.isNaN(d.getTime())?"":d.toLocaleDateString("ro-RO",{day:"numeric",month:"long",year:"numeric"});}
export function cardLines(p:Plan){return p.cardMode==="greeting"?{title:p.name?"La mulți ani, "+p.name+"!":"La mulți ani!",subtitle:"O zi specială pentru tine",lines:[p.greeting]}:{title:p.name?"Sărbătorim: "+p.name:"Ești invitat la petrecere!",subtitle:[p.age?p.age+(p.age==="1"?" an":" ani"):"",p.theme].filter(Boolean).join(" · ")||"Hai să sărbătorim!",lines:[displayDate(p.date),p.time?"Ora "+p.time:"",p.place,p.message].filter(Boolean)};}
export function packageCost(p:Plan){const r=p.rates;return Math.round(((p.kibo&&p.children<10?p.children*110:r.base+Math.max(0,p.children-r.included)*r.extra)+p.adults*r.adult)*100)/100;}
export function totals(p:Plan){const planned=Math.round(p.budget.reduce((s,b,i)=>s+(i===0&&p.autoPrice?packageCost(p):b.planned),0)*100)/100,actual=p.budget.reduce((s,b)=>s+b.actual,0),guests=p.children+p.adults;return {planned,actual,guests,remaining:Math.round((p.limit-planned)*100)/100,perGuest:guests?planned/guests:0};}
