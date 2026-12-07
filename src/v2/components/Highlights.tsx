"use client";

import { useEffect, useRef, useState } from "react";
import { highlights } from "../data/process";
import Reveal from "./Reveal";
import styles from "./Highlights.module.css";

/** Scroll caption for the 3D cards drawn by Background3D. `flat` = plain list fallback. */
export default function Highlights({ flat }: { flat: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const index = Math.min(highlights.length - 1, Math.floor(progress * highlights.length));

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return; // scroll can fire while the page is being left
      const r = ref.current.getBoundingClientRect();
      setProgress(Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={ref} id="fly" className={flat ? `section ${styles.flat}` : styles.fly}>
      <h2 className="sr-only">Highlights</h2>
      {flat ? (
        <>
        <ul className="wrap">
          {highlights.map((h) => <li key={h.title}><h3>{h.title}</h3><p>{h.text}</p></li>)}
        </ul>
        </>
      ) : (
        <div className={styles.sticky}>
          <Reveal>
          <div className={styles.caption} key={index}>
            <div className={styles.count}>0{index + 1} / 0{highlights.length}</div>
            <h3>{highlights[index].title}</h3>
            <p>{highlights[index].text}</p>
          </div>
          </Reveal>
          <span className={styles.hint}>Scroll to fly through</span>
          <div className={styles.bar}><i style={{ transform: `scaleX(${progress})` }} /></div>
        </div>
      )}
    </section>
  );
}
