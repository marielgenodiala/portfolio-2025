"use client";

import { useEffect, useState } from "react";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { goTo } from "../hooks";
import styles from "./ScrollArrow.module.css";

const labels: Record<string, string> = {
  about: "About",
  work: "Work",
  process: "Process",
  stack: "Stack",
  fly: "Highlights",
  services: "Services",
  words: "Words",
  contact: "Contact",
};
/** Scroll cue for every section: a click takes you to the next one. */
export default function ScrollArrow() {
  const [next, setNext] = useState("about");

  useEffect(() => {
    const find = () => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>(".v2 section[id]"));
      const line = window.innerHeight * 0.5;
      const following = sections.find((s) => s.getBoundingClientRect().top > line);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
      setNext(following && !atEnd ? following.id : "top");
    };
    find();
    window.addEventListener("scroll", find, { passive: true });
    window.addEventListener("resize", find);
    return () => {
      window.removeEventListener("scroll", find);
      window.removeEventListener("resize", find);
    };
  }, []);

  const up = next === "top";
  const label = up ? "Back to top" : (labels[next] ?? "Next");

  return (
    <button type="button" className={`${styles.arrow} ${up ? styles.up : ""}`} onClick={() => goTo(next)} aria-label={up ? label : `Scroll to ${label}`}>
      <span>{label}</span>
      <i aria-hidden="true"><MdKeyboardDoubleArrowDown /></i>
    </button>
  );
}
