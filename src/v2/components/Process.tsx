"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "../data/process";
import { useReducedMotion } from "../hooks";
import Reveal from "./Reveal";
import styles from "./Process.module.css";

const ProcessScene = dynamic(() => import("./ProcessScene"), { ssr: false });
const count = processSteps.length;

/** The section stays pinned while scrolling builds the model, one step at a time. */
export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();

  const travel = () => ref.current!.offsetHeight - window.innerHeight;

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return; // scroll can fire while the page is being left
      const p = -ref.current.getBoundingClientRect().top / Math.max(1, travel());
      setStep(Math.max(0, Math.min(count - 1, Math.floor(p * count))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (i: number) => {
    const top = ref.current!.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (travel() * (i + 0.5)) / count, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section ref={ref} id="process" className={styles.process}>
      <div className={styles.sticky}>
        <Reveal className={styles.fill}>
        <div className={`wrap ${styles.layout}`}>
          <div>
            <p className="lab"><b>03</b> Process</p>
            <h2 className={`title ${styles.title}`}>From first call to <em>launch</em></h2>
            <ol className={styles.steps}>
              {processSteps.map((s, i) => (
                <li key={s.title} className={i === step ? styles.active : i < step ? styles.done : undefined}>
                  <h3>
                    <button type="button" onClick={() => jump(i)} aria-current={i === step ? "step" : undefined}>
                      <small>0{i + 1}</small>
                      {s.title}
                    </button>
                  </h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className={styles.drawing}>
            <ProcessScene step={step} reduced={reduced} />
            <div className={styles.titleBlock} aria-hidden="true">
              <span>Sheet 0{step + 1} / 0{count}</span>
              <b>{processSteps[step].title}</b>
              <span>Drag to rotate</span>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
