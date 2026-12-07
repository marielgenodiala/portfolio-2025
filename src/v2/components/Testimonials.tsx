"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "../data/testimonials";
import { useReducedMotion } from "../hooks";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import styles from "./Testimonials.module.css";

const total = testimonials.length;
const tones = [styles.blue, styles.white, styles.dark];
const initials = (name: string) => name.split(" ").slice(0, 2).map((w) => w[0]).join("");

/** A deck of notes: swipe or drag the top one away. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState(0);
  const [side, setSide] = useState(-1);
  const startX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const step = (d: number) => setIndex((i) => (i + d + total) % total);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => step(1), 7000);
    return () => clearTimeout(t);
  }, [index, paused, reduced]);

  const release = () => {
    if (startX.current === null) return;
    startX.current = null;
    if (Math.abs(drag) > 70) {
      setSide(Math.sign(drag));
      step(1);
    }
    setDrag(0);
  };

  return (
    <section id="words" className="section" data-word="Words">
      <div className="wrap" onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <SectionHeading no="06" label="Words" title="Feedback &" accent="Experiences" />
        <Reveal>
        <div className={styles.layout}>
          <div>
            <div className={styles.deck}>
              {testimonials.map((t, i) => {
                const pos = (i - index + total) % total;
                const top = pos === 0;
                const gone = pos === total - 1;
                const transform = gone
                  ? `translateX(${side * 120}%) rotate(${side * 18}deg)`
                  : top
                    ? `translateX(${drag}px) rotate(${drag * 0.05}deg)`
                    : `translate(${pos * 10}px, ${pos * 18}px) rotate(${pos % 2 ? 3.5 : -3}deg) scale(${1 - pos * 0.04})`;
                return (
                  <figure
                    key={t.name}
                    className={`${styles.card} ${tones[i % tones.length]}`}
                    aria-hidden={!top}
                    style={{ transform, zIndex: gone ? total + 1 : total - pos, opacity: gone || pos > 2 ? 0 : 1, pointerEvents: top ? "auto" : "none", transition: top && drag ? "none" : undefined }}
                    onPointerDown={(e) => {
                      if ((e.target as HTMLElement).closest("a")) return; // let the link be clicked
                      startX.current = e.clientX;
                      e.currentTarget.setPointerCapture(e.pointerId);
                    }}
                    onPointerMove={(e) => startX.current !== null && setDrag(e.clientX - startX.current)}
                    onPointerUp={release}
                    onPointerCancel={release}
                  >
                    <span className={styles.mark} aria-hidden="true">“</span>
                    <blockquote>{t.content}</blockquote>
                    <figcaption>
                      <i aria-hidden="true">{initials(t.name)}</i>
                      <span>
                        {t.name}
                        <small>
                          {t.role}
                          {t.url && <> · <a href={t.url} target="_blank" rel="noopener noreferrer" tabIndex={top ? 0 : -1}>{new URL(t.url).hostname.replace("www.", "")} ↗</a></>}
                        </small>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <div className={styles.controls}>
              <button type="button" onClick={() => { setSide(1); step(-1); }} aria-label="Previous testimonial">←</button>
              <button type="button" onClick={() => { setSide(-1); step(1); }} aria-label="Next testimonial">→</button>
              <span>Swipe the card · {index + 1} / {total}</span>
            </div>
          </div>
          <ul className={styles.people}>
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
                  <i aria-hidden="true">{initials(t.name)}</i>
                  <span>{t.name}<small>{t.role}</small></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
