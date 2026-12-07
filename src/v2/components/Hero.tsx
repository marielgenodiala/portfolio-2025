"use client";

import Image from "next/image";
import { hero, site } from "../data/site";
import { goTo, useTilt } from "../hooks";
import Reveal from "./Reveal";
import styles from "./Hero.module.css";

export default function Hero() {
  const tilt = useTilt<HTMLElement>(10);
  const cta = ({ label, target }: { label: string; target: string }, line = false) => (
    <a className={`pill ${line ? "line" : ""}`} href={`#${target}`} onClick={(e) => { e.preventDefault(); goTo(target); }}>
      {label}
    </a>
  );
  return (
    <section id="top" className={styles.hero}>
      <span className={styles.ghost} aria-hidden="true">{hero.name.replace(".", "")}</span>
      <Reveal className={styles.fill}>
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.role}>{hero.role}</p>
          <h1 className={styles.title}>
            {hero.greeting}{" "}
            <em aria-label={hero.name}>
              {hero.name.split("").map((c, i) => (
                <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 70}ms` }}>{c}</span>
              ))}
            </em>
          </h1>
          <p className={styles.sub}>{hero.intro}</p>
          <div className={styles.ctas}>
            {cta(hero.primaryCta)}
            {cta(hero.secondaryCta, true)}
          </div>
          <ul className={styles.motto} aria-label={site.motto}>
            {site.motto.split(".").filter(Boolean).map((word) => <li key={word}>{word.trim()}</li>)}
          </ul>
        </div>
        <figure ref={tilt} className={styles.stage}>
          <div id="hero-photo" className={styles.card}>
            <span className={styles.arch} aria-hidden="true" />
            <div className={styles.person}>
              <Image src={hero.photo.src} alt={hero.photo.alt} width={1300} height={853} priority sizes="(min-width: 860px) 700px, 140vw" />
            </div>
            {hero.badges.map((b) => <span key={b} className={styles.badge} aria-hidden="true">{b}</span>)}
            <figcaption className={styles.chip}>{site.name} · {site.location}</figcaption>
          </div>
        </figure>
      </div>
      </Reveal>
    </section>
  );
}
