"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { categories, Category, skills, usedIn } from "../data/skills";
import { useReducedMotion } from "../hooks";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Tabs from "./Tabs";
import styles from "./SkillGlobe.module.css";

// even spread over a sphere (Fibonacci); list order keeps categories together
const points = skills.map((_, i) => {
  const y = 1 - ((i + 0.5) / skills.length) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

/** Rotation that brings a category to the front. */
function facing(category: Category) {
  const v = [0, 0, 0];
  skills.forEach((s, i) => s.category === category && points[i].forEach((n, k) => (v[k] += n)));
  const [x, y, z] = v;
  return { yaw: Math.atan2(-x, z), pitch: Math.atan2(y, Math.hypot(x, z)) };
}

export default function SkillGlobe() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<Category | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const globe = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({ yaw: 0.4, pitch: -0.2, vx: 0, vy: 0, target: null as null | { yaw: number; pitch: number }, hover: false, drag: false, moved: false, x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const el = globe.current!;
    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);
      const s = state.current;
      if (s.target && !s.drag) {
        const turn = Math.atan2(Math.sin(s.target.yaw - s.yaw), Math.cos(s.target.yaw - s.yaw));
        s.yaw += turn * 0.08;
        s.pitch += (s.target.pitch - s.pitch) * 0.08;
      } else if (!s.drag) {
        s.yaw += s.vx + (s.hover ? 0 : 0.0025);
        s.pitch += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;
      }
      const radius = el.clientWidth * 0.4;
      const cy = Math.cos(s.yaw), sy = Math.sin(s.yaw), cp = Math.cos(s.pitch), sp = Math.sin(s.pitch);
      points.forEach(([x, y, z], i) => {
        const node = items.current[i];
        if (!node) return;
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const depth = (z2 + 1) / 2;
        node.style.transform = `translate(-50%, -50%) translate(${(x1 * radius).toFixed(1)}px, ${(y2 * radius).toFixed(1)}px) scale(${(0.55 + depth * 0.55).toFixed(3)})`;
        node.style.setProperty("--depth", (0.25 + depth * 0.75).toFixed(2));
        node.style.zIndex = String(Math.round(depth * 100));
      });
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) render();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const down = (e: React.PointerEvent) => {
    Object.assign(state.current, { drag: true, moved: false, x: e.clientX, y: e.clientY, vx: 0, vy: 0 });
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.drag) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      s.moved = true;
      s.target = null;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    s.vx = dx * 0.006;
    s.vy = -dy * 0.006;
    s.yaw += s.vx;
    s.pitch += s.vy;
    s.x = e.clientX;
    s.y = e.clientY;
  };
  const up = () => (state.current.drag = false);

  const choose = (c: Category | null) => {
    setFilter(c);
    setPicked(null);
    state.current.target = c && facing(c);
  };
  const pick = (name: string, i: number) => {
    if (state.current.moved) return;
    setPicked(name);
    const [x, y, z] = points[i];
    state.current.target = { yaw: Math.atan2(-x, z), pitch: Math.atan2(y, Math.hypot(x, z)) };
  };

  const skill = skills.find((s) => s.name === picked);
  const projects = skill ? usedIn(skill.name) : [];
  const inFilter = skills.filter((s) => s.category === filter);

  return (
    <section id="stack" className="section" data-word="Stack">
      <div className="wrap">
        <SectionHeading no="04" label="Stack" title="What I" accent="build with" />
        <Reveal>
        <div className={styles.layout}>
          <div
            ref={globe}
            className={reduced ? styles.grid : styles.globe}
            role="group"
            aria-label="Skills"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerEnter={(e) => e.pointerType === "mouse" && (state.current.hover = true)}
            onPointerLeave={() => { state.current.hover = false; up(); }}
          >
            {skills.map((s, i) => (
              <button
                key={s.name}
                ref={(node) => { items.current[i] = node; }}
                type="button"
                className={`${styles.skill} ${filter && s.category !== filter ? styles.dim : ""} ${picked === s.name ? styles.picked : ""}`}
                aria-pressed={picked === s.name}
                onClick={() => pick(s.name, i)}
              >
                {s.logo && <Image src={s.logo} alt="" width={28} height={28} draggable={false} />}
                <span>{s.name}</span>
              </button>
            ))}
          </div>

          <div>
            <Tabs
              label="Skill type"
              items={[{ id: "", label: "All", count: skills.length }, ...categories.map((c) => ({ id: c, label: c, count: skills.filter((s) => s.category === c).length }))]}
              value={filter ?? ""}
              onChange={(id) => choose((id || null) as Parameters<typeof choose>[0])}
            />
            <div className={styles.detail} aria-live="polite">
              {skill ? (
                <>
                  <small>{skill.category}</small>
                  <h3>{skill.name}</h3>
                  {projects.length > 0 ? (
                    <>
                      <p>Used in</p>
                      <ul className="tags">{projects.map((p) => <li key={p}>{p}</li>)}</ul>
                    </>
                  ) : (
                    <p>Part of my toolkit.</p>
                  )}
                </>
              ) : (
                <>
                  <small>{filter ?? "Explore"}</small>
                  <h3>{filter ? `${inFilter.length} in ${filter.toLowerCase()}` : "Spin the globe"}</h3>
                  <p>{filter ? inFilter.map((s) => s.name).join(" · ") : "Drag to rotate. Select a skill to see where I've used it."}</p>
                </>
              )}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
