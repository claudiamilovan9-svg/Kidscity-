"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { WinterDay } from "@/lib/winter-vacation";
import styles from "./winter.module.css";

type Day = WinterDay & { home: { title: string; age: string; minutes: number; cost: number; href: string } | null };
const storageKey = "kidscity-winter-vacation-done-2026-2027";
const dateFormatter = new Intl.DateTimeFormat("ro-RO", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const pretty = (date: string) => dateFormatter.format(new Date(date + "T12:00:00Z"));
const months = [{ key: "2026-12", label: "Decembrie 2026" }, { key: "2027-01", label: "Ianuarie 2027" }];
const weekdays = ["Lu", "Ma", "Mi", "Jo", "Vi", "Sâ", "Du"];

export default function WinterPlanner({ days, today }: { days: Day[]; today: string }) {
  const first = days[0].date;
  const last = days[days.length - 1].date;
  const [selected, setSelected] = useState(today < first ? first : today > last ? last : today);
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState(true);
  const detail = useRef<HTMLElement>(null);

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
  function choose(date: string, scroll = false) {
    setSelected(date);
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
      <div><h2 id="vacation-calendar-title">Calendarul vacanței</h2><p>Alege data și descoperă o idee pentru ziua respectivă.</p></div>
      <div className={styles.progressWrap}>
        <label htmlFor="winter-progress">Zile bifate: <strong>{done.length}/{days.length}</strong></label>
        <progress id="winter-progress" value={done.length} max={days.length}/>
        <small>{stored ? "Progresul se păstrează pe acest dispozitiv." : "Progresul nu poate fi salvat pe acest dispozitiv."}</small>
      </div>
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
              return <button type="button" className={styles.dayButton} key={d.date} aria-label={pretty(d.date) + (d.date === today ? ", astăzi" : "") + (complete ? ", bifată" : "")} aria-pressed={selected === d.date} data-today={d.date === today ? "true" : undefined} onClick={() => choose(d.date, true)}>
                <span>{Number(d.date.slice(-2))}</span>{complete && <small aria-hidden="true">✓</small>}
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
        <Link className={styles.eventButton} href={"/evenimente?date=" + day.date}><span aria-hidden="true">📅</span><span><strong>Evenimente în {pretty(day.date)}</strong><small>Deschide calendarul pentru data selectată</small></span><b aria-hidden="true">→</b></Link>
        <button type="button" className={styles.doneButton} aria-pressed={isDone} disabled={!ready} onClick={toggle}>{isDone ? "✓ Zi bifată — debifează" : "○ Am făcut o activitate în această zi"}</button>
      </div>
    </section>
  </section>;
}
