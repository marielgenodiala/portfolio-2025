"use client";

import { useEffect, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { testimonials } from "../data/testimonials";
import { useReducedMotion } from "../hooks";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import styles from "./Testimonials.module.css";

const total = testimonials.length;

/** One quote at a time. Use the arrows or swipe; it also moves on by itself. */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const step = (d: number) => setIndex((i) => (i + d + total) % total);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => step(1), 7000);
    return () => clearTimeout(t);
  }, [index, paused, reduced]);

  return (
    <section id="words" className="section">
      <div className={`wrap ${styles.area}`}>
        <span className={styles.mark} aria-hidden="true">“</span>
        <SectionHeading no="06" label="Words" title="Feedback &" accent="Experiences" />
        <Reveal>
          <div
            className={styles.block}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div
              className={styles.stage}
              onPointerDown={(e) => (startX.current = e.clientX)}
              onPointerUp={(e) => {
                const moved = startX.current === null ? 0 : e.clientX - startX.current;
                startX.current = null;
                if (Math.abs(moved) > 60) step(moved < 0 ? 1 : -1);
              }}
              onPointerCancel={() => (startX.current = null)}
            >
              {testimonials.map((t, i) => (
                <figure key={t.name} className={`${styles.quote} ${i === index ? styles.on : ""}`} aria-hidden={i !== index}>
                  <blockquote>{t.content}</blockquote>
                  <figcaption>
                    <b>{t.name}</b>
                    <small>
                      {t.role}
                      {t.url && <> · <a href={t.url} target="_blank" rel="noopener noreferrer">{new URL(t.url).hostname.replace("www.", "")} ↗</a></>}
                    </small>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className={styles.controls}>
              <button type="button" onClick={() => step(-1)} aria-label="Previous testimonial"><MdChevronLeft /></button>
              <span>{index + 1} / {total}</span>
              <button type="button" onClick={() => step(1)} aria-label="Next testimonial"><MdChevronRight /></button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
