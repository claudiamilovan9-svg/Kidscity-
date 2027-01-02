export const normalize=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export const suggestions=["Pictură","Patinoar","Piscină","Parc de aventură","Plimbări cu ponei","Pian","Petreceri pentru copii","Înot","Fotbal","Dans","Balet","Robotică","Teatru","Canto","Chitară","Engleză","Germană","Franceză","Tenis","Gimnastică","Karate","Judo","Baschet","Volei","Ateliere creative","Modelaj","Desen","Cinema","Locuri de joacă","Excursii","Safari","Capibara","Grădiniță","Afterschool","Șah","Programare","Echitație","Muzică","Spectacole","Gratuit","Weekend"];
export const towns=["Timișoara","Dumbrăvița","Giroc","Moșnița Nouă","Ghiroda","Chișoda","Moșnița Veche","Giarmata","Săcălaz"];
export function interpret(q:string){
 let term=normalize(q).replace(/\b(?:pentru )?(?:un|o) (?:copil|fetita|baiat|fata)\b/g," ").replace(/\b(?:varsta de|la varsta|varsta|fetita|baiat|fata)\b/g," ").replace(/\b(\d{1,2})\s+de\s+ani\b/g,"$1 ani").replace(/\b(innot|innotul|inotul|swimming)\b/g,"inot").replace(/\b(pictura|pictat|picturi)\b/g,"pictura").replace(/\b(robotica|robotii|roboti)\b/g,"robotica").replace(/\b(gaseste|cursuri|curs|lectii|lectie|antrenamente|antrenament|aproape de mine|in apropierea mea|in apropiere|as vrea|caut|vreau)\b/g," ").replace(/[^\p{L}\p{N}\s]/gu," ").replace(/\s+/g," ").trim();
 const town=towns.find(t=>new RegExp("\\b"+normalize(t)+"\\b").test(term));
 if(town)term=term.replace(normalize(town),"");
 const age=term.match(/\b(\d{1,2})\s*ani?\b/);
 if(age)term=term.replace(age[0],"");
 const budget=term.match(/\b(?:(?:sub|pana la|maxim|max|buget)\s*)?(\d+)\s*(?:lei|ron)\b/);
 if(budget)term=term.replace(budget[0],"");
 const free=/\b(gratuit\w*|gratis|intrare libera)\b/.test(term);
 const period=/\b(?:joaca|playgrounds?)\b/.test(term)?"":/\bweekend\b/.test(term)?"weekend":/\bmaine\b/.test(term)?"tomorrow":/\b(astazi|azi)\b/.test(term)?"today":"";
 const travel=/\b(safari|capibara|capybara|ungaria|serbia|excursii|aquapark)\b/.test(term);
 const cinema=/\b(cinema|film|filme)\b/.test(term);
 term=term.replace(/\b(gratuit\w*|gratis|intrare libera|weekend|maine|astazi|azi|pentru|copilul|copilului|copil|copiii|copii|familie|de|in|la|cu|unde|mergem|pot|merge|activitati|eveniment|evenimente|ce|facem)\b/g," ").replace(/\b(innot|swimming)\b/g,"inot").replace(/\b(football|soccer)\b/g,"fotbal").replace(/\s+/g," ").trim();
 if(/\b(?:joaca|playgrounds?)\b/.test(term)){
   term=term.replace(/\bindoor\b/g,"interior").replace(/\b(outdoor|aer liber)\b/g,"exterior").replace(/\bplaygrounds?\b/g,"locuri joaca");
   if(/^joaca\b/.test(term))term="locuri "+term;
 }
 const setting=/\bjoaca\b/.test(term)?term.match(/\b(interior|exterior)\b/)?.[1]:undefined;
 const distance=travel?term.match(/\b(\d+)\s*km\b/)?.[1]:undefined;
 if(setting)term=term.replace(setting,"").trim();
 if(distance)term=term.replace(/\b\d+\s*km\b/,"").trim();
 const p=new URLSearchParams();if(term)p.set("q",term);if(town)p.set("locality",town);if(age&&Number(age[1])<=18)p.set("exactAge",age[1]);if(budget)p.set("maxPrice",budget[1]);if(free)p.set("free","1");if(period)p.set("period",period);
 const activityParams=new URLSearchParams(p);
 if(setting)activityParams.set("playType",setting==="interior"?"indoor":"outdoor");
 const activitySuffix=activityParams.toString()?"?"+activityParams.toString():"";
 const suffix=p.toString()?"?"+p.toString():"";
 const raw=normalize(q);
 const kind=cinema?"cinema":travel?"trip":/\b(joaca|playground)\b/.test(term)?"play":period||/\b(eveniment|evenimente|spectacol|spectacole|festival|concert|turneu)\b/.test(raw)?"events":/\b(?:cursuri|curs|lectii|lectie|antrenamente|antrenament)\b/.test(raw)||/^(sah|inot|dans|pictura|fotbal|robotica|balet|karate|tenis|pian|gimnastica|germana|franceza|canto|calarie|schi|judo|baschet|volei|modelaj|desen|programare|echitatie|muzica|engleza|vioara|chitara|handbal|scrima|patinaj)$/.test(term)?"course":"general";
 const label=term.split(" ").map(w=>[...suggestions,"Chitară","Vioară","Engleză","Scrimă","Călărie","Schi","Știință","Științe","Începători"].find(t=>normalize(t)===w)?.toLowerCase()||q.toLowerCase().split(/[^\p{L}\p{N}]+/u).find(t=>normalize(t)===w)||w).join(" ");
 return {setting,distance,kind,label,town,age:age?.[1],budget:budget?.[1],free,period,term,links:[{name:"Cursuri și activități",href:(/\b(?:loc(?:uri)? joaca|spati(?:u|i) joaca|playgrounds?)\b/.test(term)?"/locuri-de-joaca":"/activitati")+activitySuffix},{name:"Evenimente",href:"/evenimente"+suffix},{name:"Cinema",href:"/cinema-pentru-copii"+suffix},{name:"Weekend în familie",href:"/weekend"+suffix}].sort((a,b)=>Number(b.name===(travel?"Weekend în familie":cinema?"Cinema":period?"Evenimente":"Cursuri și activități"))-Number(a.name===(travel?"Weekend în familie":cinema?"Cinema":period?"Evenimente":"Cursuri și activități")))};
}
