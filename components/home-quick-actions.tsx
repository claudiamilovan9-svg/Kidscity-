"use client";
import Link from "next/link";
import LocalText from "@/components/local-text";
import {useEffect,useState} from "react";
const actions=[
["☀️","Evenimente azi","/evenimente?period=today","#fff0d5"],
["🎁","Activități gratuite","/gratuit","#e0f3e9"],
["📍","În apropiere","/harta","#e1edff"],
["🎨","Cursuri și activități","/activitati","#ebe5ff"],
["🎬","Evenimente și cinema","/evenimente","#fff0d5"],
["🛝","Locuri de joacă","/locuri-de-joaca","#e0f3e9"],
["🎒","Școală","/scoala","#e1edff"],
["🩺","Medici și sănătate","/sanatate","#e0f3e9"],
["🌳","Weekend în familie","/weekend","#dff2ed"],
["🎂","Aniversări","/aniversari","#ffe8df"],
["🎨","Activități acasă","/activitati-acasa","#e0f3e9"],
["🍎","Bucătăria KidsCity","/bucataria-kids","#fff0d5"],
["🌈","Ghidul familiei","/ghid-familie","#ebe5ff"],
["❤️","Favoritele mele","/favorite","#fce5f0"]];
export default function HomeQuickActions(){const [date,D]=useState("");useEffect(()=>{const update=()=>D(new Intl.DateTimeFormat("ro-RO",{timeZone:"Europe/Bucharest",weekday:"long",day:"numeric",month:"long"}).format(new Date()));update();const id=setInterval(update,60000);return()=>clearInterval(id)},[]);return <section className="kc-quick" aria-label="Idei rapide pentru familie"><div className="kc-quick-heading"><div><h1><LocalText>Bine ai venit în KidsCity!</LocalText> ☀️</h1><p><LocalText>Ce facem astăzi cu cei mici?</LocalText></p></div>{date&&<small>{date}</small>}</div><button type="button" className="kc-ask-kiki" onClick={()=>window.dispatchEvent(new Event("kidscity-open-kiki"))}><span aria-hidden="true">✨</span><span><strong>Întreabă-l pe Kiki</strong><small>Găsește idei pentru familia ta</small></span><span aria-hidden="true">→</span></button><nav className="kc-quick-grid" aria-label="Acces rapid">{actions.map(([emoji,title,href,color])=><Link key={href} href={href} style={{background:color}}><span aria-hidden="true">{emoji}</span><strong><LocalText>{title}</LocalText></strong></Link>)}</nav><style>{`
.kc-quick{max-width:1120px;margin:auto;padding:16px 14px 8px;color:#253047}.kc-quick-heading{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px}.kc-quick-heading h1{font-size:clamp(24px,5vw,38px);line-height:1.2;margin:0}.kc-quick-heading p{margin:5px 0 0;font-size:15px}.kc-quick-heading small{color:#62596e}.kc-ask-kiki{display:flex;align-items:center;gap:12px;width:100%;border:0;background:#6547c1;color:white;padding:13px 15px;border-radius:16px;text-align:left;cursor:pointer;font:inherit}.kc-ask-kiki span:nth-child(2){flex:1;min-width:0}.kc-ask-kiki strong,.kc-ask-kiki small{display:block}.kc-ask-kiki small{color:#fff;font-size:12px;margin-top:3px}.kc-quick-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}.kc-quick-grid a{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:76px;padding:8px 4px;border-radius:13px;border:1px solid #25304712;color:#253047;text-decoration:none;overflow-wrap:normal;word-break:normal;line-height:1.25}.kc-quick-grid a > span{font-size:24px;margin-bottom:5px}.kc-quick-grid a strong,.kc-quick-grid a strong span{font-size:clamp(13px,3.4vw,16px);line-height:1.25; margin:0;overflow-wrap:normal;word-break:normal}.kc-quick-grid a strong{max-width:100%}@media(max-width:370px){.kc-quick-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}.kc-quick a:focus-visible,.kc-ask-kiki:focus-visible{outline:3px solid #7257d8;outline-offset:2px}@media(min-width:800px){.kc-quick-grid{grid-template-columns:repeat(6,minmax(0,1fr))}}
`}</style></section>}
