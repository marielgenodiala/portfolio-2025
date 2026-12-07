"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { activities } from "../data/about";
import { useReducedMotion } from "../hooks";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import Tabs from "./Tabs";
import styles from "./Gallery.module.css";

const photos = activities.flatMap((a, group) => a.images.map((src) => ({ src, group, title: a.title })));
const images = photos.map((p) => p.src);
const STEP = 360 / photos.length;
const wrapIndex = (angle: number) => ((Math.round(-angle / STEP) % photos.length) + photos.length) % photos.length;

/** All life photos on one 3D ring. Drag to spin, tap a photo to enlarge. */
export default function Gallery() {
  const reduced = useReducedMotion();
  const ring = useRef<HTMLDivElement>(null);
  const [front, setFront] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const state = useRef({ angle: 0, velocity: 0, target: null as number | null, hover: false, drag: false, moved: false, x: 0 });

  useEffect(() => {
    const el = ring.current!;
    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);
      const s = state.current;
      if (!s.drag) {
        if (s.target !== null) s.angle += (s.target - s.angle) * 0.08;
        else {
          s.angle += s.velocity - (s.hover || reduced ? 0 : 0.08);
          s.velocity *= 0.94;
        }
      }
      el.style.setProperty("--angle", `${s.angle.toFixed(2)}deg`);
      Array.from(el.children).forEach((child, i) => {
        const facing = Math.cos(((i * STEP + s.angle) * Math.PI) / 180);
        (child as HTMLElement).style.opacity = (0.2 + Math.max(0, facing) * 0.8).toFixed(2);
      });
      setFront(wrapIndex(s.angle));
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) render();
    });
    io.observe(el.parentElement!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  /** Turn the shortest way to put photo `i` in front. */
  const show = (i: number) => {
    const s = state.current;
    const delta = ((((-i * STEP - s.angle) % 360) + 540) % 360) - 180;
    s.target = s.angle + delta;
  };
  const up = () => (state.current.drag = false);
  const group = photos[front].group;

  return (
    <Reveal className={styles.block}>
      <h3 className="subtitle">Beyond the <em>keyboard</em></h3>
      <Tabs
        label="Activity"
        items={activities.map((a) => ({ id: a.title, label: a.title }))}
        value={activities[group].title}
        onChange={(id) => show(photos.findIndex((p) => p.title === id) + 1)}
      />
      <p className={styles.description}>{activities[group].description}</p>
      <div
        className={styles.scene}
        onPointerDown={(e) => Object.assign(state.current, { drag: true, moved: false, x: e.clientX, velocity: 0 })}
        onPointerMove={(e) => {
          const s = state.current;
          if (!s.drag) return;
          const dx = e.clientX - s.x;
          if (!s.moved) {
            if (Math.abs(dx) < 6) return;
            s.moved = true;
            s.target = null;
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          s.velocity = dx * 0.22;
          s.angle += s.velocity;
          s.x = e.clientX;
        }}
        onPointerUp={up}
        onPointerCancel={up}
        onPointerEnter={(e) => e.pointerType === "mouse" && (state.current.hover = true)}
        onPointerLeave={() => { state.current.hover = false; up(); }}
      >
        <div ref={ring} className={styles.ring}>
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              style={{ "--a": `${i * STEP}deg` } as React.CSSProperties}
              onClick={() => !state.current.moved && setOpen(i)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && show(i)}
              aria-label={`Open ${p.title} photo ${i + 1}`}
            >
              <Image src={p.src} alt={`${p.title} ${i + 1}`} fill sizes="(min-width: 760px) 240px, 150px" draggable={false} />
            </button>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" onClick={() => show((front - 1 + photos.length) % photos.length)} aria-label="Previous photo">←</button>
        <span>Drag to spin · {front + 1} / {photos.length}</span>
        <button type="button" onClick={() => show((front + 1) % photos.length)} aria-label="Next photo">→</button>
      </div>
      {open !== null && <Lightbox images={images} index={open} label={photos[open].title} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </Reveal>
  );
}
