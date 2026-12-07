"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { about } from "../data/about";
import { socials } from "../data/site";
import { useReducedMotion } from "../hooks";
import Extras from "./Extras";
import Reveal from "./Reveal";
import styles from "./About.module.css";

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

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal>
          <p className="lab"><b>01</b> About</p>
          <h2 className="title">About <em>me</em></h2>
          <LitStatement />
        </Reveal>
        <div className={styles.about}>
          <Reveal className={styles.photoCell}>
            <div className={styles.portrait}>
              <Image src={about.photo} alt="About Mariel" fill sizes="(min-width: 900px) 420px, 90vw" />
            </div>
          </Reveal>
          <Reveal>
            <div className={styles.story}>
              {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <div className={styles.social}>
                <a href={socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
                <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              </div>
            </div>
            <dl className={styles.facts}>
              {about.facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Extras />
      </div>
    </section>
  );
}
