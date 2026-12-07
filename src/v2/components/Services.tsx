"use client";

import { useState } from "react";
import { services } from "../data/services";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ServiceVisual from "./ServiceVisual";
import styles from "./Services.module.css";

interface Props {
  picked: string[];
  onToggle: (title: string) => void;
  onStart: () => void;
}

export default function Services({ picked, onToggle, onStart }: Props) {
  const [active, setActive] = useState(0);

  const detail = (i: number) => {
    const s = services[i];
    const added = picked.includes(s.title);
    return (
      <div key={s.title} className={styles.detail}>
        <ServiceVisual kind={s.visual} />
        <p className={styles.name}>{s.title}</p>
        <p>{s.description}</p>
        <button type="button" className={styles.add} aria-pressed={added} onClick={() => onToggle(s.title)}>
          {added ? "✓ Added to your message" : "+ Add to your message"}
        </button>
      </div>
    );
  };

  return (
    <section id="services" className="section" data-word="Services">
      <div className="wrap">
        <SectionHeading no="05" label="Services" title="What do you" accent="need?" />
        <Reveal>
          <div className={styles.layout}>
            <ul className={styles.list}>
              {services.map((s, i) => (
                <li key={s.title} className={i === active ? styles.active : undefined}>
                  <h3>
                    <button type="button" aria-expanded={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && window.matchMedia("(min-width: 940px)").matches && setActive(i)}>
                      <small>0{i + 1}</small>
                      <span>{s.title}</span>
                      <b aria-hidden="true">{picked.includes(s.title) ? "✓" : "→"}</b>
                    </button>
                  </h3>
                  <div className={styles.inline} hidden={i !== active}>{detail(i)}</div>
                </li>
              ))}
            </ul>
            <div className={styles.stage}>{detail(active)}</div>
          </div>
          <div className={styles.tray}>
            {picked.length ? (
              <ul>
                {picked.map((title) => (
                  <li key={title}>
                    <button type="button" onClick={() => onToggle(title)} aria-label={`Remove ${title}`}>{title} ×</button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Pick one or more. I&apos;ll start the message for you.</p>
            )}
            <button className="pill" type="button" onClick={onStart}>Start a message →</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
