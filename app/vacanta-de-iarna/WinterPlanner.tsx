"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { bucharestDayKey, normalizeCatalog, eventDetailHref } from "@/lib/catalog-search";
import { campPeriod } from "@/lib/event-period";
import Link from "next/link";
import type { WinterDay } from "@/lib/winter-vacation";
import styles from "./winter.module.css";

type Day = WinterDay & { home: { title: string; age: string; minutes: number; cost: number; href: string } | null };
const storageKey = "kidscity-winter-vacation-done-2026-2027";
const dateFormatter = new Intl.DateTimeFormat("ro-RO", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const pretty = (date: string) => dateFormatter.format(new Date(date + "T12:00:00Z"));
const months = [{ key: "2026-12", label: "Decembrie 2026" }, { key: "2027-01", label: "Ianuarie 2027" }];
const weekdays = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];
type PublicEvent = { id: string; title: string; organizer: string; locality: string; venue: string | null; category: string; starts_at: string; ends_at: string | null; age_label: string | null; price_label: string | null; verification_status: string };
const zone = "Europe/Bucharest";
const eventTime = (event: PublicEvent) => campPeriod(event)?.label ?? new Intl.DateTimeFormat("ro-RO", {timeZone: zone,hour:"2-digit",minute:"2-digit"}).format(new Date(event.starts_at));
const scheduleCaption = (count: number) => count === 1 ? "1 programare" : count + " programări";
function groupEvents(items: PublicEvent[]) {
  const groups = new Map<string, PublicEvent[]>();
  for (const event of items) {
    const key = [event.title, event.venue ?? event.organizer, event.locality].map(normalizeCatalog).join("|");
    const group = groups.get(key) ?? [];
    group.push(event);
    groups.set(key, group);
  }
  return [...groups.values()];
}
function eventValue(items: PublicEvent[], field: "price_label" | "age_label") {
  const values = [...new Set(items.map(item => item[field]).filter(Boolean))];
  return values.length === 1 ? values[0] : values.length > 1 ? (field === "price_label" ? "Tarife diferite — vezi detalii" : "Vârste diferite — vezi detalii") : null;
}

export default function WinterPlanner({ days, today }: { days: Day[]; today: string }) {
  const first = days[0].date;
  const last = days[days.length - 1].date;
  const [selected, setSelected] = useState(today < first ? first : today > last ? last : today);
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState(true);
  const detail = useRef<HTMLElement>(null);
  const [eventState, setEventState] = useState<{ status: "loading" | "ready" | "error"; rows: PublicEvent[] }>({ status:"loading", rows:[] });
  const [attempt, setAttempt] = useState(0);
  const [showAllEvents, setShowAllEvents] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setEventState({ status:"loading", rows:[] });
      try {
        // Same public, read-only catalog as the general EventsCalendar.
        const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || "https://nwjbqulxdzjsswrbkbsh.supabase.co", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_evfql3aND0_BiIfzP5R6Nw_hOa0jy_r", {auth:{persistSession:false,autoRefreshToken:false}});
        // Pad the UTC bounds and use the Bucharest calendar key for exact days.
        const start = new Date(Date.parse(first+"T00:00:00Z")-86400000).toISOString();
        const end = new Date(Date.parse(last+"T00:00:00Z")+2*86400000).toISOString();
        const all: PublicEvent[] = [];
        const pageSize = 500;
        for (let offset=0; active; offset+=pageSize) {
          const result = await db.from("kidscity_events").select("id,title,organizer,locality,venue,category,starts_at,ends_at,age_label,price_label,verification_status")
            .in("verification_status",["verified","pending"]).gte("starts_at",start).lt("starts_at",end)
            .order("starts_at",{ascending:true}).order("id",{ascending:true}).range(offset,offset+pageSize-1);
          if (result.error) throw result.error;
          const batch = (result.data ?? []) as PublicEvent[];
          all.push(...batch);
          if (batch.length < pageSize) break;
        }
        // Deduplicate equivalent sessions exactly as the regular events page.
        const seen = new Set<string>();
        const rows = all.filter(event => {
          const date = bucharestDayKey(new Date(event.starts_at));
          const key = normalizeCatalog(event.title)+"|"+new Date(event.starts_at).getTime()+"|"+normalizeCatalog(event.venue??"");
          if (date < first || date > last || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        if (active) setEventState({status:"ready",rows});
      } catch {
        if (active) setEventState({status:"error",rows:[]});
      }
    }
    void load();
    return () => {active=false;};
  }, [first,last,attempt]);

  const eventsByDay = useMemo(() => {
    const result = new Map<string, PublicEvent[]>();
    for (const event of eventState.rows) {
      const date = bucharestDayKey(new Date(event.starts_at));
      const batch = result.get(date) ?? [];
      batch.push(event);
      result.set(date,batch);
    }
    return result;
  }, [eventState.rows]);

  useEffect(() => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(raw)) setDone([...new Set(raw.filter((v): v is string => typeof v === "string" && days.some(day => day.date === v)))]);
    } catch { setStored(false); }
    finally { setReady(true); }
  }, [days]);

  const day = days.find(x => x.date === selected) ?? days[0];
  const index = days.findIndex(x => x.date === day.date);
  const isDone = done.includes(day.date);
  const dayEvents = eventsByDay.get(day.date) ?? [];
  const groups = groupEvents(dayEvents);
  const displayedGroups = showAllEvents ? groups : groups.slice(0,5);
  function choose(date: string, scroll = false) {
    setSelected(date);
    setShowAllEvents(false);
    if (scroll) requestAnimationFrame(() => detail.current?.scrollIntoView({ block: "start" }));
  }
  function toggle() {
    const next = isDone ? done.filter(d => d !== day.date) : [...done, day.date];
    setDone(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStored(true); }
    catch { setStored(false); }
  }

  return <section id="calendar-vacanta" className={styles.planner} aria-labelledby="vacation-calendar-title">
    <div className={styles.sectionHeading}>
      <div><h2 id="vacation-calendar-title">Calendarul vacanței</h2><p>Alege data pentru a vedea evenimentele și ideile pentru ziua respectivă.</p></div>
      <div className={styles.progressWrap}>
        <label htmlFor="winter-progress">Zile bifate: <strong>{done.length}/{days.length}</strong></label>
        <progress id="winter-progress" value={done.length} max={days.length}/>
        <small>{stored ? "Progresul se păstrează pe acest dispozitiv." : "Progresul nu poate fi salvat pe acest dispozitiv."}</small>
      </div>
    </div>

    <div style={{margin:"0 0 12px",padding:"10px 12px",background:"#f4f8f6",border:"1px solid #dcebe1",borderRadius:12,fontSize:13,lineHeight:1.55}}>
      {eventState.status==="loading" ? <span role="status">Se încarcă programările din KidsCity…</span> : eventState.status==="error" ? <div role="alert">Nu am putut încărca programările. <button type="button" className={styles.secondary} style={{padding:"5px 9px",minHeight:36}} onClick={()=>setAttempt(a=>a+1)}>Reîncearcă</button></div> : <><strong style={{color:"#276749"}}>{eventState.rows.length} programări publicate · {eventsByDay.size} zile cu evenimente</strong><br/><span style={{display:"inline-block",background:"#d9f0e2",color:"#20593c",padding:"1px 5px",borderRadius:4,fontWeight:700}}>3</span> = numărul de programări din ziua respectivă · ✓ = zi bifată. „–” înseamnă că nu avem încă programări publicate.</>}
    </div>
    <div className={styles.months}>
      {months.map(month => {
        const dates = days.filter(d => d.date.startsWith(month.key));
        const firstWeekday = (new Date(dates[0].date + "T12:00:00Z").getUTCDay() + 6) % 7;
        return <section className={styles.month} key={month.key} aria-label={month.label}>
          <h3>{month.label}</h3>
          <div className={styles.calendarGrid}>
            {weekdays.map(label => <span className={styles.weekday} key={label} aria-hidden="true">{label}</span>)}
            {Array.from({ length: firstWeekday }, (_, i) => <span key={"blank-" + i} aria-hidden="true"/>)}
            {dates.map(d => {
              const complete = done.includes(d.date);
              const count = eventsByDay.get(d.date)?.length ?? 0;
              const active = selected === d.date;
              return <button type="button" className={styles.dayButton} key={d.date} style={{minHeight:60,padding:"4px 1px",gap:0}} aria-label={pretty(d.date) + (d.date === today ? ", astăzi" : "") + (eventState.status==="ready" ? ", "+(count ? scheduleCaption(count) : "nicio programare publicată") : "") + (complete ? ", bifată" : "")} aria-pressed={active} data-today={d.date === today ? "true" : undefined} onClick={() => choose(d.date, true)}>
                <span>{Number(d.date.slice(-2))}</span>
                {eventState.status==="ready" && <span aria-hidden="true" style={{fontSize:11,lineHeight:"16px",minWidth:19,padding:"0 3px",borderRadius:6,background:count?"#d9f0e2":"transparent",color:count?"#20593c":active?"#fff":"#776c91",fontWeight:count?800:400}}>{count || "–"}</span>}
                {complete && <small aria-hidden="true">✓</small>}
              </button>;
            })}
          </div>
        </section>;
      })}
    </div>

    <section ref={detail} className={styles.detail} aria-labelledby="winter-day-title">
      <div className={styles.dateRow}>
        <button type="button" className={styles.arrow} aria-label="Ziua anterioară" disabled={index === 0} onClick={() => choose(days[index - 1].date)}>‹</button>
        <div><p className={styles.dateLabel}>{pretty(day.date)}</p><h2 id="winter-day-title">{day.title}</h2></div>
        <button type="button" className={styles.arrow} aria-label="Ziua următoare" disabled={index === days.length - 1} onClick={() => choose(days[index + 1].date)}>›</button>
      </div>
      <section aria-labelledby="winter-events-title" style={{margin:"0 0 18px",padding:"14px 0",borderTop:"1px solid #eee8f5",borderBottom:"1px solid #eee8f5"}}>
        <h3 id="winter-events-title" style={{margin:"0 0 5px",fontSize:"clamp(20px,4vw,25px)"}}>Evenimentele zilei</h3>
        {eventState.status === "loading" ? <p role="status">Încărcăm evenimentele din calendar…</p> : eventState.status === "error" ? <p>Nu am putut încărca lista. Poți deschide calendarul general.</p> : !dayEvents.length ? <p>Încă nu avem programări publicate în KidsCity pentru această zi. Poți alege una dintre ideile de mai jos.</p> : <>
          <p style={{margin:"0 0 12px",fontSize:14,color:"#62596e"}}>{scheduleCaption(dayEvents.length)} · {groups.length} {groups.length===1?"eveniment":"evenimente"} distincte ca titlu și locație. Orele și disponibilitatea se confirmă la organizator.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,260px),1fr))",gap:10}}>
            {displayedGroups.map(items => {
              const event=items[0];
              const pending=items.some(item=>item.verification_status==="pending");
              return <article key={event.id} style={{background:"#faf8ff",border:"1px solid #e6dcef",borderRadius:12,padding:12,minWidth:0}}>
                <p style={{fontWeight:700,fontSize:12,color:"#5843a8",margin:"0 0 3px"}}>{event.category}</p>
                <h4 style={{fontSize:16,lineHeight:1.3,margin:"0 0 6px",overflowWrap:"anywhere"}}>{event.title}</h4>
                <p style={{fontSize:13,margin:"3px 0",color:"#4c5263"}}>{[event.venue,event.locality].filter(Boolean).join(" · ")}</p>
                <div style={{display:"flex",gap:5,flexWrap:"wrap",padding:"6px 0"}}>
                  {items.map(item=><Link key={item.id} href={eventDetailHref(item.id,day.date,false)} title={item.verification_status==="pending"?"Program de confirmat":"Detalii în calendar"} style={{background:"#fff",border:"1px solid #d8cbed",borderRadius:8,padding:"7px 8px",color:"#493799",fontSize:13,fontWeight:700,textDecoration:"none"}}>{eventTime(item)}{item.verification_status==="pending"?" *":""}</Link>)}
                </div>
                {eventValue(items,"price_label") && <p style={{fontSize:13,margin:"4px 0"}}>{eventValue(items,"price_label")}</p>}
                {eventValue(items,"age_label") && <p style={{fontSize:13,margin:"4px 0"}}>Vârstă: {eventValue(items,"age_label")}</p>}
                {pending && <p style={{fontSize:12,margin:"4px 0",color:"#925800"}}>* Program de confirmat la organizator</p>}
                <Link className={styles.textLink} href={eventDetailHref(event.id,day.date,false)}>Detalii și rezervări →</Link>
              </article>;
            })}
          </div>
          {groups.length>5 && <button type="button" className={styles.secondary} style={{marginTop:10}} aria-expanded={showAllEvents} onClick={()=>setShowAllEvents(x=>!x)}>{showAllEvents?"Arată mai puține evenimente":"Vezi toate cele "+groups.length+" evenimente ale zilei"}</button>}
        </>}
        <Link className={styles.eventButton} style={{marginTop:12}} href={"/evenimente?date="+day.date}><span aria-hidden="true">📅</span><span><strong>Calendar complet pentru {pretty(day.date)}</strong><small>Toate programările și detaliile din KidsCity</small></span><b aria-hidden="true">→</b></Link>
      </section>
      <h3 style={{fontSize:20,margin:"0 0 10px"}}>Idei pentru această zi</h3>
      <div className={styles.ideas}>
        <article className={styles.ideaHome}>
          <p className={styles.ideaTag}><span aria-hidden="true">🏠</span> Acasă · fără cost*</p>
          <h3>{day.home?.title ?? "Activitate creativă în familie"}</h3>
          <p>{day.homeTip}</p>
          {day.home && <p className={styles.meta}>{day.home.age} · {day.home.minutes} min</p>}
          <Link className={styles.primary} href={day.home?.href ?? "/activitati-acasa"}>Vezi pașii activității →</Link>
          <Link className={styles.textLink} href="/activitati-acasa">Alte idei după vârstă</Link>
        </article>
        <article className={styles.ideaOut}>
          <p className={styles.ideaTag}><span aria-hidden="true">🌟</span> O alternativă pentru familie</p>
          <h3>{day.outingTitle}</h3>
          <p>{day.outingTip}</p>
          <Link className={styles.secondary} href={day.outingHref}>Descoperă opțiunea →</Link>
        </article>
      </div>
      <p className={styles.note}>* Fără cost suplimentar dacă ai deja materialele necesare.</p>
      <div className={styles.actionPanel}>
        <button type="button" className={styles.doneButton} aria-pressed={isDone} disabled={!ready} onClick={toggle}>{isDone ? "✓ Zi bifată — debifează" : "○ Am făcut o activitate în această zi"}</button>
      </div>
    </section>
  </section>;
}
