"use client";

import Image from "next/image";
import { useState } from "react";
import { experience } from "../data/about";
import Reveal from "./Reveal";
import styles from "./Journey.module.css";

const month = (s: string) => {
  const [y, m] = s.split("-").map(Number);
  return y * 12 + m - 1;
};
const roles = experience.flatMap((c) => c.roles.map((r) => ({ ...r, company: c.company, logo: c.logo, tenure: c.duration })));

/** Career timeline: bars are drawn from each role's dates; pick one to read it. */
export default function Journey() {
  const [index, setIndex] = useState(0);

  const pick = (i: number, lane: HTMLElement) => {
    setIndex(i);
    // on phones the details sit below the timeline, so bring them into view
    if (window.matchMedia("(max-width: 759px)").matches) {
      requestAnimationFrame(() => lane.parentElement?.nextElementSibling?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
    }
  };
  const now = new Date();
  const today = now.getFullYear() * 12 + now.getMonth() + 1;
  const first = Math.floor(Math.min(...roles.map((r) => month(r.from))) / 12) * 12;
  const span = today - first;
  const pct = (m: number) => `${(((m - first) / span) * 100).toFixed(2)}%`;
  const years = Array.from({ length: Math.ceil(span / 12) }, (_, i) => first / 12 + i);

  return (
    <Reveal className={styles.block}>
      <h3 className="subtitle">Work <em>Experience</em></h3>
      <div className={styles.timeline}>
        <div className={styles.years} aria-hidden="true" suppressHydrationWarning>
          {years.map((y) => <span key={y} style={{ left: pct(y * 12) }}>{y}</span>)}
        </div>
        {roles.map((r, i) => (
          <button key={r.title} type="button" className={styles.lane} aria-pressed={i === index} onClick={(e) => pick(i, e.currentTarget)}>
            <span className={styles.label}>{r.title}<small>{r.company}</small></span>
            <span className={styles.track}>
              <i
                className={r.to ? undefined : styles.current}
                style={{ left: pct(month(r.from)), width: `calc(${pct(r.to ? month(r.to) + 1 : today)} - ${pct(month(r.from))})`, transitionDelay: `${i * 90}ms` }}
                suppressHydrationWarning
              />
            </span>
          </button>
        ))}
      </div>

      <div className={styles.stage} aria-live="polite">
        {roles.map((role, i) => (
        <article key={role.title} className={styles.card} hidden={i !== index}>
          <header>
            {role.logo ? <Image src={role.logo} alt={`${role.company} logo`} width={56} height={56} /> : <span aria-hidden="true">{role.company[0]}</span>}
            <div>
              <h4>{role.title}</h4>
              <p suppressHydrationWarning>{role.company}{role.tenure ? ` (${role.tenure})` : ""} · {role.type ? `${role.type} · ` : ""}{role.period}</p>
            </div>
          </header>
          <ol>
            {role.description.map((d, n) => <li key={d} style={{ animationDelay: `${150 + n * 60}ms` }}>{d}</li>)}
          </ol>
        </article>
        ))}
      </div>
    </Reveal>
  );
}
