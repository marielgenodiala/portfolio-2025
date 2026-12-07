"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import About from "./components/About";
import Contact, { Draft } from "./components/Contact";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Nav from "./components/Nav";
import CursorGlitter from "./components/CursorGlitter";
import ScrollArrow from "./components/ScrollArrow";
import Process from "./components/Process";
import Services from "./components/Services";
import SkillGlobe from "./components/SkillGlobe";
import Testimonials from "./components/Testimonials";
import Work from "./components/Work";
import { goTo, useReducedMotion } from "./hooks";

const Background3D = dynamic(() => import("./components/Background3D"), { ssr: false });

export default function Portfolio() {
  const reduced = useReducedMotion();
  const [noWebGL, setNoWebGL] = useState(false);
  const onUnsupported = useCallback(() => setNoWebGL(true), []);
  const [picked, setPicked] = useState<string[]>([]);
  const [draft, setDraft] = useState<Draft>({ subject: "", message: "" });

  const toggle = (title: string) => setPicked((p) => (p.includes(title) ? p.filter((t) => t !== title) : [...p, title]));
  const start = () => {
    if (picked.length) {
      setDraft({
        subject: `Project: ${picked.join(", ")}`,
        message: `Hi Mariel,\n\nI'm interested in:\n${picked.map((t) => `- ${t}`).join("\n")}\n\nHere's what I have in mind: `,
      });
    }
    goTo("contact");
    setTimeout(() => document.getElementById("v2-message")?.focus({ preventScroll: true }), 700);
  };

  return (
    <>
      {!noWebGL && <Background3D reduced={reduced} onUnsupported={onUnsupported} />}
      <Nav />
      <ScrollArrow />
      <CursorGlitter />
      <Hero />
      <About />
      <Work />
      <Process />
      <SkillGlobe />
      <Highlights flat={noWebGL || reduced} />
      <Services picked={picked} onToggle={toggle} onStart={start} />
      <Testimonials />
      <Contact draft={draft} onDraft={setDraft} />
    </>
  );
}
