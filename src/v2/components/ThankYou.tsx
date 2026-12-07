"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { MdCheck } from "react-icons/md";
import { site, socials } from "../data/site";
import { useReducedMotion } from "../hooks";
import CursorGlitter from "./CursorGlitter";
import styles from "./ThankYou.module.css";

const Background3D = dynamic(() => import("./Background3D"), { ssr: false });

/** Shown after the contact form has been sent. */
export default function ThankYou() {
  const reduced = useReducedMotion();
  const [noWebGL, setNoWebGL] = useState(false);
  const onUnsupported = useCallback(() => setNoWebGL(true), []);
  const [name, setName] = useState("");

  useEffect(() => setName(sessionStorage.getItem("v2-sender") ?? ""), []);

  return (
    <>
      {!noWebGL && <Background3D reduced={reduced} onUnsupported={onUnsupported} />}
      <CursorGlitter />
      <main className={styles.page}>
        <span className={styles.ghost} aria-hidden="true">Thanks</span>
        <Link href="/" className={styles.logo} aria-label="Back to home">
          <Image src="/images/mg-logo.png" alt="MG Logo" width={110} height={110} priority />
        </Link>

        <div className={styles.content}>
          <div className={styles.planet} aria-hidden="true">
            <i />
            <i />
            <MdCheck />
          </div>
          <p className={styles.kicker}>Message sent</p>
          <h1 className={styles.title}>
            Thank you{name && ","} <em>{name || "so much"}!</em>
          </h1>
          <p className={styles.text}>I&apos;ve received your message and will get back to you as soon as possible.</p>
          <div className={styles.actions}>
            <Link href="/" className="pill">Back to home →</Link>
            <Link href="/#work" className="pill line">See my work</Link>
          </div>
        </div>

        <footer className={styles.footer}>
          <span>{site.motto}</span>
          <span className={styles.links}>
            {Object.entries(socials).map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>)}
          </span>
        </footer>
      </main>
    </>
  );
}
