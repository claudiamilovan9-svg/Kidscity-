// Run with Node 24: node --test tests/family-paths.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import {interpret} from "../lib/busola-query.ts";
import {candidates,defaults} from "../lib/weekend-candidates.ts";
import {parseSaved,eventLink} from "../lib/saved-events.ts";

test("Curs cu vârstă, localitate și preț",()=>{
 const c=interpret("Caut cursuri de șah pentru un copil de 7 ani în Giroc maxim 100 lei");
 assert.deepEqual([c.kind,c.term,c.age,c.town,c.budget],["course","sah","7","Giroc","100"]);
});
test("Cursuri fără diacritice",()=>{
 assert.equal(interpret("sah 7 ani").label,"șah");
 assert.equal(interpret("franceză 8 ani").kind,"course");
});
test("Locuri de joacă cu filtru transmis catalogului",()=>{
 for(const [term,value] of [["indoor","indoor"],["în aer liber","outdoor"]]){
   const c=interpret("locuri de joacă "+term);
   assert.equal(new URL(c.links[0].href,"https://www.kidscityapp.ro").searchParams.get("playType"),value);
 }
});
test("Cinema păstrează perioada",()=>assert.equal(interpret("cinema mâine").period,"tomorrow"));
const place={town:"Test",name:"Muzeu test",type:"Muzee și cultură",min:40,km:30,country:"Serbia",age:3};
const prefs={...defaults,travel:60,reserve:60,hours:8};
test("Timpul de frontieră intră în limita pe sens",()=>{
 const has=travel=>candidates([place],{...prefs,travel}).some(x=>x.p===place);
 assert.equal(has(60),false);assert.equal(has(70),true);
});
test("Bugetul include drumul dus-întors și masa tuturor",()=>{
 const p={...place,country:"România"};
 const run=budget=>candidates([p],{...prefs,budget,meal:10}).find(x=>x.p===p);
 assert.equal(run(125),undefined);assert.equal(run(126).total,126);
});
test("Buget gratuit și alternativa în interior",()=>{
 const plans=candidates([place],{...prefs,budget:0,setting:"Interior"});
 assert.ok(plans.length>0&&plans.every(x=>x.total===0&&x.stay));
});
test("Favorite ordonate cronologic, inclusiv date vechi",()=>{
 const e={title:"Atelier",locality:"Giroc",starts_at:"2027-01-03T10:00:00Z",id:"a"};
 assert.deepEqual(parseSaved(JSON.stringify([e,null,{...e,id:"b",starts_at:"2027-01-02T10:00:00Z"}])).map(x=>x.id),["b","a"]);
 assert.throws(()=>parseSaved("date invalide"));
});
test("Ziua locală și identificatorul evenimentului",()=>{
 assert.equal(eventLink({id:"a/b",starts_at:"2027-01-01T22:30:00Z"}),"/evenimente?date=2027-01-02&event=a%2Fb");
});
