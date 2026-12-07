"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { MdCode, MdGroups, MdPeopleAlt, MdSportsTennis, MdWork } from "react-icons/md";
import { about, activities } from "../data/about";
import { site, socials } from "../data/site";
import { useReducedMotion, useTilt } from "../hooks";
import Extras from "./Extras";
import Reveal from "./Reveal";
import styles from "./About.module.css";

const icons = [MdWork, MdPeopleAlt, MdCode, MdGroups, MdSportsTennis];

/** Words light up as the statement scrolls into view. */
function LitStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const words = [...about.lead.split(" ").map((w) => [w, false] as const), ...`${about.leadStack}.`.split(" ").map((w) => [w, true] as const)];

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return; // scroll can fire while the page is being left
      const r = ref.current.getBoundingClientRect();
      setProgress(Math.max(0, Math.min(1, (window.innerHeight * 0.88 - r.top) / (window.innerHeight * 0.5))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <p ref={ref} className={styles.big}>
      {words.map(([word, accent], i) => (
        <span key={i} className={reduced || i < progress * words.length ? styles.lit : undefined}>
          {accent ? <em>{word}</em> : word}{" "}
        </span>
      ))}
    </p>
  );
}

const spotlight = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export default function About() {
  const tilt = useTilt<HTMLDivElement>(9);
  return (
    <section id="about" className="section" data-word="About">
      <div className="wrap">
        <Reveal>
          <p className="lab"><b>01</b> About</p>
          <h2 className="title">About <em>me</em></h2>
          <LitStatement />
        </Reveal>
        <div className={styles.bento}>
          <Reveal className={styles.photoCell}>
            <div ref={tilt} className={styles.stage}>
              <div className={styles.portrait}>
                <Image src={about.photo} alt="About Mariel" fill sizes="(min-width: 860px) 420px, 90vw" />
                <span className={styles.motto}>{site.motto}</span>
              </div>
              {activities.map((a) => (
                <span key={a.title} className={styles.snap} aria-hidden="true">
                  <Image src={a.images[0]} alt="" fill sizes="140px" />
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className={styles.storyCell}>
            <div className={`${styles.tile} ${styles.story}`} onPointerMove={spotlight}>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <div className={styles.social}>
                <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              </div>
            </div>
          </Reveal>
          {about.facts.map(([term, value], i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={term} delay={i * 80} className={styles[`fact${i}`]}>
                <div className={styles.tile} onPointerMove={spotlight}>
                  <Icon aria-hidden="true" />
                  <small>{term}</small>
                  <b>{value}</b>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Extras />
      </div>
    </section>
  );
}
