"use client";

import Image from "next/image";
import { useState } from "react";
import { workProjects } from "../data/work";
import { useTilt } from "../hooks";
import styles from "./Showcase.module.css";

function Art({ image, title }: { image: string; title: string }) {
  const ref = useTilt<HTMLDivElement>(16);
  return (
    <div ref={ref} className={styles.art}>
      <div className={styles.orbit} data-skeleton>
        <i />
        <i />
        <Image src={image} alt={`${title} illustration`} width={190} height={190} />
      </div>
    </div>
  );
}

/** Work projects as panels: the chosen one opens wide, the others wait as spines. */
export default function Showcase() {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.panels}>
      {workProjects.map((w, i) => {
        const open = i === active;
        return (
          <article key={w.title} className={`${styles.panel} ${open ? styles.open : ""}`}>
            <h3>
              <button type="button" aria-expanded={open} onClick={() => setActive(i)}>
                <span className={styles.no}>0{i + 1}</span>
                <Image src={w.image} alt="" width={40} height={40} />
                <span className={styles.name}>{w.title}</span>
              </button>
            </h3>
            <div className={styles.body} inert={!open}>
              <div className={styles.clip}>
                <div className={styles.content}>
                  <Art image={w.image} title={w.title} />
                  <div className={styles.text}>
                    <ul className={styles.roles}>{w.role.split(" • ").map((r) => <li key={r}>{r}</li>)}</ul>
                    <p className={styles.title} aria-hidden="true">{w.title}</p>
                    <p>{w.description}</p>
                    <ul className="tags">{w.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
