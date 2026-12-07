"use client";

import Image from "next/image";
import { useState } from "react";
import { activities, experience } from "../data/about";
import Gallery from "./Gallery";
import Journey from "./Journey";
import Modal from "./Modal";
import Reveal from "./Reveal";
import styles from "./Extras.module.css";

const roles = experience.reduce((n, c) => n + c.roles.length, 0);
const photos = activities.flatMap((a) => a.images);
const doors = [
  {
    id: "journey",
    title: "Work",
    accent: "Experience",
    note: `${roles} roles on a timeline`,
    images: experience.flatMap((c) => (c.logo ? [c.logo] : [])),
    Panel: Journey,
  },
  {
    id: "life",
    title: "Beyond the",
    accent: "keyboard",
    note: `${photos.length} photos on a 3D ring`,
    images: activities.map((a) => a.images[0]),
    Panel: Gallery,
  },
];

/** The two optional parts of About, each opened in a window. */
export default function Extras() {
  const [open, setOpen] = useState("");

  return (
    <div className={styles.extras}>
      <Reveal>
        <div className={styles.doors}>
          {doors.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`${styles.door} ${d.id === "life" ? styles.photos : ""}`}
              aria-haspopup="dialog"
              onClick={() => setOpen(d.id)}
            >
              <span className={styles.stack} aria-hidden="true">
                {d.images.map((src) => (
                  <span key={src}><Image src={src} alt="" fill sizes="90px" /></span>
                ))}
              </span>
              <b>{d.title} <em>{d.accent}</em></b>
              <small>{d.note}</small>
              <span className={styles.toggle}>View +</span>
            </button>
          ))}
        </div>
      </Reveal>
      {/* closed parts stay in the page, hidden, so their text can still be indexed */}
      {doors.map(({ id, title, accent, Panel }) =>
        open === id ? (
          <Modal key={id} title={title} accent={accent} onClose={() => setOpen("")}>
            <div className={styles.panel}>
              <Panel />
            </div>
          </Modal>
        ) : (
          <div key={id} hidden>
            <Panel />
          </div>
        ),
      )}
    </div>
  );
}
