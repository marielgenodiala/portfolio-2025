"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { highlights } from "../data/process";

const K = 0.02; // world units travelled per scrolled pixel

function panelTexture({ heading, sub, note, tags }: (typeof highlights)[number]["panel"], i: number, font: string) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 640;
  const x = c.getContext("2d")!;
  x.fillStyle = "#102f38";
  x.strokeStyle = "rgba(186,135,89,.55)";
  x.lineWidth = 3;
  x.beginPath();
  x.roundRect(2, 2, 1020, 636, 12);
  x.fill();
  x.stroke();
  x.font = `700 210px ${font}`;
  x.textAlign = "right";
  x.strokeStyle = "rgba(186,135,89,.35)";
  x.strokeText(`0${i + 1}`, 980, 250);
  x.textAlign = "left";
  const line = (text: string, color: string, size: number, weight: number, y: number) => {
    x.fillStyle = color;
    x.font = `${weight} ${size}px ${font}`;
    x.fillText(text, 60, y, 900);
  };
  line(heading, "#fff", 76, 600, 330);
  line(sub, "#e3c6a6", 44, 500, 392);
  line(note, "#e3c6a6", 34, 400, 450);
  let px = 60;
  x.font = `600 26px ${font}`;
  for (const t of tags) {
    const w = x.measureText(t).width + 36;
    x.strokeStyle = "rgba(186,135,89,.55)";
    x.lineWidth = 2;
    x.beginPath();
    x.roundRect(px, 520, w, 52, 6);
    x.stroke();
    x.fillStyle = "#fcefdc";
    x.fillText(t, px + 18, 555);
    px += w + 12;
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function Background3D({ reduced, onUnsupported }: { reduced: boolean; onUnsupported: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: ref.current!, antialias: true, alpha: true });
    } catch {
      onUnsupported();
      return;
    }
    const canvas = ref.current!;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
    const TH = Math.tan((25 * Math.PI) / 180);
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    scene.fog = new THREE.Fog(0x050e12, 10, 62);

    // particles: one repeating block that follows the camera
    const DEPTH = 90;
    const count = window.innerWidth < 700 ? 1100 : 2600;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [new THREE.Color(0xe3c6a6), new THREE.Color(0xfcefdc), new THREE.Color(0xba8759), new THREE.Color(0x5f97a3)];
    for (let i = 0; i < count; i++) {
      pos.set([rand(-34, 34), rand(-20, 20), rand(-DEPTH, 0)], i * 3);
      const q = palette[(Math.random() * palette.length) | 0];
      col.set([q.r, q.g, q.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    // round, soft-edged stars instead of square points
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const pen = sprite.getContext("2d")!;
    const fade = pen.createRadialGradient(16, 16, 0, 16, 16, 16);
    fade.addColorStop(0.35, "#fff");
    fade.addColorStop(1, "rgba(255,255,255,0)");
    pen.fillStyle = fade;
    pen.fillRect(0, 0, 32, 32);
    const star = new THREE.CanvasTexture(sprite);
    const dots = new THREE.PointsMaterial({ map: star, size: 0.13, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false });
    const fields = [new THREE.Points(geo, dots), new THREE.Points(geo, dots)];
    scene.add(...fields);

    // core behind the hero photo
    const core = new THREE.Group();
    scene.add(core);
    core.visible = !!document.getElementById("hero-photo");
    const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), new THREE.MeshBasicMaterial({ color: 0xba8759, wireframe: true, transparent: true, opacity: 0.45 }));
    core.add(ico);
    const rings = [0xfcefdc, 0xe3c6a6, 0xba8759].map((color, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05 + i * 0.25, 0.005 + i * 0.001, 8, 160), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45 }));
      ring.rotation.set(rand(0, 3), rand(0, 3), 0);
      core.add(ring);
      return ring;
    });

    // pages without the highlights section (thank-you) show only stars and rings
    const panels = (document.getElementById("fly") ? highlights : []).map(() => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, fog: false }));
      m.visible = false;
      scene.add(m);
      return m;
    });
    let disposed = false;
    document.fonts.ready.then(() => {
      if (disposed) return;
      const font = getComputedStyle(canvas).fontFamily;
      panels.forEach((m, i) => {
        m.material.map = panelTexture(highlights[i].panel, i, font);
        m.material.needsUpdate = true;
      });
    });

    const layout = () => {
      const w = window.innerWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      const narrow = w < 700;
      const scale = Math.max(0.35, Math.min(0.78, (2 * 6.5 * TH * cam.aspect * (narrow ? 0.76 : 0.95)) / 6.4));
      const fly = document.getElementById("fly");
      const top = fly ? fly.getBoundingClientRect().top + window.scrollY : 0;
      const len = fly ? Math.max(1, fly.offsetHeight - window.innerHeight) : 1;
      panels.forEach((m, i) => {
        const y = top + ((i + 0.5) / panels.length) * len;
        m.userData = { z: 8 - y * K - 6.5, x: narrow ? 0 : (i % 2 ? 1 : -1) * 0.9 * scale, y: (i % 3 - 1) * 0.25 + (narrow ? 0.8 : 0.2), ry: (i % 2 ? -1 : 1) * 0.2 };
        m.scale.setScalar(scale);
        m.position.set(m.userData.x, m.userData.y, m.userData.z);
      });
      const photo = document.getElementById("hero-photo")?.getBoundingClientRect();
      if (photo) {
        const hh = 8 * TH;
        const cx = photo.left + photo.width / 2;
        const cy = photo.top + window.scrollY + photo.height / 2;
        core.position.set(((cx / w) * 2 - 1) * hh * cam.aspect, (-(cy / h) * 2 + 1) * hh, 0);
        core.scale.setScalar(Math.max(0.5, photo.width * ((2 * hh) / h) * 0.4));
      }
    };
    layout();
    // accordions and tabs change the page height, which moves the highlight section
    const observer = new ResizeObserver(layout);
    observer.observe(document.body);
    window.addEventListener("resize", layout);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      if (reduced || e.pointerType === "touch") return;
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const smooth = (a: number, b: number, v: number) => {
      const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    let sy = window.scrollY;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      sy += (window.scrollY - sy) * (reduced ? 1 : 0.1);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const cz = 8 - sy * K;
      cam.position.set(mouse.x * 0.5, mouse.y * 0.3, cz);
      cam.lookAt(mouse.x * 0.3, mouse.y * 0.2, cz - 10);
      const base = Math.floor(cz / DEPTH) * DEPTH;
      fields[0].position.z = base + DEPTH;
      fields[1].position.z = base;
      if (!reduced) {
        ico.rotation.x += dt * 0.25;
        ico.rotation.y += dt * 0.35;
        rings.forEach((r, i) => {
          r.rotation.z += dt * (0.25 + i * 0.15);
          r.rotation.x += dt * 0.08;
        });
      }
      core.rotation.set(-mouse.y * 0.35, mouse.x * 0.5, 0);
      panels.forEach((m, i) => {
        const d = cz - m.userData.z;
        const a = reduced || !m.material.map ? 0 : smooth(26, 14, d) * smooth(1.2, 4, d);
        m.material.opacity = a;
        m.visible = a > 0.01;
        m.rotation.set(-mouse.y * 0.06, m.userData.ry + mouse.x * 0.12, 0);
        m.position.y = m.userData.y + Math.sin(t * 0.7 + i) * 0.08;
      });
      renderer.render(scene, cam);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh || o instanceof THREE.Points)) return;
        o.geometry.dispose();
        const m = o.material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      star.dispose();
      renderer.dispose();
    };
  }, [reduced, onUnsupported]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "fixed", inset: 0, width: "100%", height: "100lvh", zIndex: 0, pointerEvents: "none", fontFamily: "var(--sans)" }} />;
}
