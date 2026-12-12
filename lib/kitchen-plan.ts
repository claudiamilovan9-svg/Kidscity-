import {recipes} from "@/lib/recipes";
export const weekdays=["Luni","Marți","Miercuri","Joi","Vineri","Sâmbătă","Duminică"] as const;
export const mealSlots=["Mic dejun","Prânz","Cină","Pachețel / gustare"] as const;
export const STORAGE_KEY="kidscity-kitchen-plan-v1";
export type KitchenPlan={days:string[][];extras:string[];manual:string[];checked:string[]};
export const initialKitchenPlan=():KitchenPlan=>({days:weekdays.map(()=>mealSlots.map(()=>"")),extras:[],manual:[],checked:[]});
const recipeMap=new Map(recipes.map(r=>[r.slug,r]));
export function normalizeIngredient(v:string){return v.trim().replace(/\s+/g," ").toLocaleLowerCase("ro");}
export function restoreKitchenPlan(raw:unknown):KitchenPlan{
 const p=(raw&&typeof raw==="object"?raw:{}) as Partial<KitchenPlan>;
 const slug=(v:unknown)=>typeof v==="string"&&recipeMap.has(v)?v:"";
 return {days:weekdays.map((_,i)=>mealSlots.map((_,j)=>slug(p.days?.[i]?.[j]))),extras:Array.isArray(p.extras)?[...new Set(p.extras.map(slug).filter(Boolean))].slice(0,recipes.length):[],manual:Array.isArray(p.manual)?[...new Set(p.manual.filter((v):v is string=>typeof v==="string").map(v=>v.trim().slice(0,100)).filter(Boolean))].slice(0,100):[],checked:Array.isArray(p.checked)?p.checked.filter((v):v is string=>typeof v==="string").map(v=>v.slice(0,200)).slice(0,500):[]};
}
export function getShoppingList(p:KitchenPlan){
 const list=new Map<string,{key:string;label:string;uses:number;manual:boolean}>();
 const add=(label:string,manual:boolean)=>{const key=normalizeIngredient(label);if(!key)return;const current=list.get(key);if(current){if(!manual)current.uses++;else current.manual=true;}else list.set(key,{key,label,uses:manual?0:1,manual});};
 [...p.days.flat(),...p.extras].forEach(slug=>recipeMap.get(slug)?.ingredients.forEach(i=>add(i,false)));
 p.manual.forEach(i=>add(i,true));
 return [...list.values()].sort((a,b)=>a.label.localeCompare(b.label,"ro"));
}
export function clearStaleChecks(previous:KitchenPlan,next:KitchenPlan){const before=new Map(getShoppingList(previous).map(i=>[i.key,i.uses]));const after=new Map(getShoppingList(next).map(i=>[i.key,i.uses]));return {...next,checked:next.checked.filter(k=>after.has(k)&&before.get(k)===after.get(k))};}
