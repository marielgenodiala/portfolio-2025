"use client";

import Image from "next/image";
import { useState } from "react";
import { designNote, designProjects, teamProjects } from "../data/work";
import { goTo } from "../hooks";
import { demos } from "./Demos";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Showcase from "./Showcase";
import Tabs from "./Tabs";
import styles from "./Work.module.css";

const tabs = ["Team Projects", "Work", "Design"] as const;

export default function Work() {
  const [tab, setTab] = useState<(typeof tabs)[number]>(tabs[0]);
  const [openRow, setOpenRow] = useState(teamProjects[0].title);
  const [design, setDesign] = useState<number | null>(null);

  return (
    <section id="work" className="section" data-word="Work">
      <div className="wrap">
        <SectionHeading no="02" label="Selected work" title="Products I've" accent="built" />
        <div className={styles.tabs}>
          <Tabs label="Project type" items={tabs.map((t) => ({ id: t, label: t }))} value={tab} onChange={(id) => setTab(id as (typeof tabs)[number])} />
        </div>

        <Reveal>
          <div className={styles.rows} hidden={tab !== "Team Projects"}>
            {teamProjects.map((p, i) => {
              const open = openRow === p.title;
              const Demo = demos[p.title];
              return (
                <div key={p.title} className={`${styles.row} ${open ? styles.open : ""}`}>
                  <h3 className={styles.title}>
                    <button type="button" className={styles.head} aria-expanded={open} onClick={() => setOpenRow(open ? "" : p.title)}>
                      <span className={styles.no}>0{i + 1}</span>
                      <span className={styles.name}>{p.title}</span>
                      <span className={styles.plus} aria-hidden="true">+</span>
                    </button>
                  </h3>
                  <div className={styles.body} inert={!open}>
                    <div>
                      <div className={styles.inner}>
                        <div>
                          <Image className={styles.logo} src={p.image} alt={`${p.title} logo`} width={72} height={72} />
                          <p>{p.description}</p>
                          <ul className="tags">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
                          <a className="pill line" href={p.githubUrl} target="_blank" rel="noopener noreferrer">View Project →</a>
                        </div>
                        {Demo && <Demo />}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        <div className={styles.showcase} hidden={tab !== "Work"}><Showcase /></div>

          <div hidden={tab !== "Design"}>
            <div className={styles.designs}>
              {designProjects.map((d, i) => (
                <button key={d.id} type="button" onClick={() => setDesign(i)} aria-label={`Open ${d.title}`}>
                  <Image src={d.image} alt={d.title} fill sizes="(min-width: 860px) 380px, 90vw" />
                </button>
              ))}
            </div>
            <p className={styles.note}>{designNote}</p>
          </div>

          <a className="pill" href="#contact" onClick={(e) => { e.preventDefault(); goTo("contact"); }}>Ask about more projects →</a>
        </Reveal>
        {design !== null && (
          <Lightbox images={designProjects.map((d) => d.image)} index={design} label="Design project" onIndex={setDesign} onClose={() => setDesign(null)} downloadable />
        )}
      </div>
    </section>
  );
}
