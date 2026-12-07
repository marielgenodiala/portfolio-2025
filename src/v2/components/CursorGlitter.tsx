"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks";

const colors = ["#fcefdc", "#e3c6a6", "#ba8759", "#ffffff"];

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

/** Glitter that trails the mouse (or a finger). It only draws while there are sparks. */
export default function CursorGlitter() {
  const reduced = useReducedMotion();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const sheet = canvas.current!;
    const pen = sheet.getContext("2d")!;
    const sparks: Spark[] = [];
    let frame = 0;
    let ticks = 0;
    let last: { x: number; y: number } | null = null;

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      sheet.width = window.innerWidth * ratio;
      sheet.height = window.innerHeight * ratio;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = () => {
      ticks++;
      pen.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= 0.022;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        const r = s.size * s.life * (0.65 + 0.35 * Math.sin(ticks * 0.4 + i));
        pen.globalAlpha = s.life;
        pen.fillStyle = s.color;
        pen.beginPath();
        pen.moveTo(s.x, s.y - r);
        pen.quadraticCurveTo(s.x, s.y, s.x + r, s.y);
        pen.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
        pen.quadraticCurveTo(s.x, s.y, s.x - r, s.y);
        pen.quadraticCurveTo(s.x, s.y, s.x, s.y - r);
        pen.fill();
      }
      frame = sparks.length ? requestAnimationFrame(draw) : 0;
    };

    const move = (e: PointerEvent) => {
      const from = last ?? { x: e.clientX, y: e.clientY };
      const dx = e.clientX - from.x;
      const dy = e.clientY - from.y;
      const count = Math.min(12, Math.ceil(Math.hypot(dx, dy) / 7));
      for (let n = 0; n < count; n++) {
        const along = Math.random();
        if (sparks.length > 260) sparks.shift();
        sparks.push({
          x: from.x + dx * along + (Math.random() - 0.5) * 16,
          y: from.y + dy * along + (Math.random() - 0.5) * 16,
          vx: (Math.random() - 0.5) * 0.8,
          vy: Math.random() * 0.9 - 0.2,
          size: 3 + Math.random() * 6,
          life: 1,
          color: colors[(Math.random() * colors.length) | 0],
        });
      }
      last = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const lift = () => (last = null);

    size();
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", lift, { passive: true });
    document.documentElement.addEventListener("pointerleave", lift);
    return () => {
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", lift);
      document.documentElement.removeEventListener("pointerleave", lift);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return <canvas ref={canvas} aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 300, width: "100%", height: "100%", pointerEvents: "none" }} />;
}
