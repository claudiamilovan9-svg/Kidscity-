export type Place={name:string;town:string;age:number;type:string;country:string;description:string;km:number;min:number;url:string;price:string};
export const defaults={age:5,adults:2,kids:1,budget:200,travel:60,hours:5,setting:"Ambele",meal:0,rate:0.6,reserve:0,start:10};
export type Prefs=typeof defaults;
const home="Acasă";
const local=(name:string,description:string,inside=false):Place=>({name,description,town:"Timișoara",country:"România",age:0,type:inside?home:"Plimbări",min:0,km:0,price:"Fără bilet",url:inside?"/activitati-acasa":"https://visit-timisoara.com/ro/o-zi-in-timisoara/"});
const indoor=["Muzee și cultură","Știință și descoperire",home];
export function candidates(places:Place[],f:Prefs){
 const pool=[...places,local("Parcul Rozelor","Descoperiți împreună forme și culori pe aleile parcului."),local("Piața Unirii","Căutați trei fațade colorate și desenați clădirea preferată."),local("Atelier de povești","Alegeți trei obiecte din casă și inventați împreună o poveste.",true),local("Galeria familiei","Desenați fiecare un animal și organizați o expoziție în sufragerie.",true)];
 return pool.flatMap(p=>{
 const inside=indoor.includes(p.type)&&p.name!=="Muzeul Satului Bănățean";
 const mixed=p.type==="Parcuri acvatice"||p.type==="Castele și istorie";
 const stay=p.type===home;
 const city=p.town==="Timișoara";
 const ride=stay?0:city?20:p.min+(p.country==="România"?0:30);
 if(p.name==="Arsenal Park"||f.age<p.age||(!city&&(!p.min||ride>f.travel))||(f.setting!=="Ambele"&&(mixed||inside!==(f.setting==="Interior"))))return [];
 const free=stay||p.type==="Plimbări";
 const village=p.name==="Muzeul Satului Bănățean";
 if(!free&&!village&&!f.reserve)return [];
 const tickets=free?0:village?20*f.adults:f.reserve;
 const road=city?0:Math.ceil(p.km*2*f.rate);
 const food=f.meal*(f.adults+f.kids);
 const total=tickets+road+food;
 const visit=Math.min(stay?60:120,f.hours*60-2*ride-30);
 if(total>f.budget||visit<(stay||free?45:75))return [];
 const map=stay?"":"https://www.google.com/maps/dir/?api=1&origin=Timisoara&destination="+encodeURIComponent(p.name.split(" – ")[0]+", "+p.town+", "+p.country)+(city?"&travelmode=walking":"&travelmode=driving");
 const clock=(mins:number)=>String(Math.floor(mins/60)).padStart(2,"0")+":"+String(mins%60).padStart(2,"0");
 const start=f.start*60,arrive=start+ride,pause=arrive+visit,finish=pause+30+ride;
 const agenda=[...(stay?[]:[clock(start)+" · Plecare din Timișoara"+(city?" pe jos":" cu mașina")]),clock(arrive)+" · "+p.name,clock(pause)+(f.meal?" · Pauză de masă":" · Gustare de acasă"),...(stay?[]:[clock(pause+30)+" · Plecare spre casă"]),clock(finish)+" · Sfârșitul planului"];
 const backup=inside?"Dacă se închide, faceți acasă un teatru de umbre.":"Dacă plouă, faceți acasă un colaj cu locul pe care voiați să-l vizitați.";
 const cost="Total estimat "+total+" lei · transport "+road+" · masă "+food+" · bilete "+tickets+(!free&&!village?" (rezervă introdusă, tarif neconfirmat)":"");
 return [{p,agenda,cost,backup,total,map,ride,finish,stay,unverified:!free&&!village}];
 }).sort((a,b)=>Number(a.stay)-Number(b.stay)||Number(a.unverified)-Number(b.unverified)||b.ride-a.ride);
}

