export function partyOffers(children:number,age:number,date:string,weekend=true,adults=0){
 const day=date?new Date(date+"T12:00:00").getDay():-1;
 const late=date?day===0||day>=5:weekend;
 const gravity="https://zerogravitycenter.ro/kids/aniversari-copii-timisoara";
 const kids="https://kidsparkgarden.ro/oferte.pdf";
 const options=[
 {place:"Animus Arena",label:"Animus Arena · Party Privat",min:1,max:24,young:7,old:Infinity,base:800,included:24,extra:0,detail:"7+ ani · 2 ore de arenă exclusivă. Maximum 24 de participanți, câte 8 în joc simultan. Verifică separat condițiile pentru însoțitori.",url:"https://animusarena.ro/aniversari-copii-timisoara"},
 {place:"KidsPark Dumbrăvița",label:"KidsPark · Kibo’s friends 10",min:1,max:Infinity,young:0,old:Infinity,base:1000,included:10,extra:95,detail:"3 ore · joacă interior și exterior, meniu, băuturi și o sesiune de escaladă pentru fiecare copil. Confirmă tarifele din broșura 2025 la 0754 404 404.",url:kids+"#page=5"},
 ...[false,true].map(vip=>({place:"KidsPark Dumbrăvița",label:vip?"KidsPark · VIP":"KidsPark · Gaming",min:1,max:Infinity,young:8,old:Infinity,base:0,included:0,extra:vip?150:100,detail:"8+ ani · 3 ore · meniu și băuturi. "+(vip?"Interior, exterior, gaming și escaladă.":"Sală gaming exclusivă și joacă afară.")+" Confirmă oferta 2025.",url:kids+"#page="+(vip?8:7)})),
 {place:"Noso",label:"Noso",min:8,max:Infinity,young:0,old:Infinity,base:0,included:0,extra:90,detail:"4 ore · joacă și meniu pentru copii. Minimum 8 copii.",url:"https://noso.ro/pachet-petrecere/"},
 {place:"Camelot Playground",label:"Camelot Playground",min:1,max:Infinity,young:0,old:Infinity,base:late?1200:1000,included:15,extra:50,detail:"4 ore · închiriere exclusivă. Catering separat. Confirmă capacitatea.",url:"https://camelotplayground.ro/despre-noi"},
 ...[true,false].map(junior=>({place:"Zero Gravity Center",label:junior?"Gravity Junior":"Gravity Entertainment",min:junior?6:10,max:junior?12:25,young:junior?0:4,old:junior?4:12,base:0,included:0,extra:(junior?90:110)+(late?20:0),detail:junior?"3 ore · 0–4 ani · 6–12 copii · meniu și joacă.":"3 ore · 4–12 ani · 10–25 copii · meniu, joacă și animator.",url:gravity}))
 ];
 return options.map(o=>({...o,cost:o.included===10&&children<10?110*children:o.base+Math.max(0,children-o.included)*o.extra,
 reason:o.place==="Animus Arena"&&children+adults>24?"Peste 24 de persoane. Verifică la locație câți adulți participă la joc.":children<o.min?"Minimum "+o.min+" copii":children>o.max?"Maximum "+o.max+" copii":age&&(age<o.young||age>o.old)?"În afara vârstei indicate":""}));
}
