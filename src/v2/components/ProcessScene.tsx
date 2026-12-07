"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const PAPER = 0xfcefdc;
const ACCENT = 0xe3c6a6;
const SLATE = 0x1a4c59;

/**
 * Architectural model that is built stage by stage:
 * 0 site plan, 1 structural frame, 2 floors and walls, 3 roof and landscaping.
 */
export default function ProcessScene({ step, reduced }: { step: number; reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef(step);
  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    const canvas = ref.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera();
    camera.position.set(10, 9, 10);
    camera.lookAt(0, 1.9, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x0a1d23, 2.1));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(6, 10, 3);
    scene.add(sun);
    const model = new THREE.Group();
    scene.add(model);

    const stages = [0, 1, 2, 3].map(() => new THREE.Group());
    model.add(...stages);
    const line = new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.55 });
    const box = (stage: number, w: number, h: number, d: number, x: number, y: number, z: number, color: number, opacity = 1) => {
      const geometry = new THREE.BoxGeometry(w, h, d);
      const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color, transparent: opacity < 1, opacity }));
      mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry), line));
      mesh.position.set(x, y, z);
      stages[stage].add(mesh);
    };

    // 0: plot, drawing grid and footprint
    const grid = new THREE.GridHelper(9, 18, SLATE, 0x102f38);
    stages[0].add(grid);
    box(0, 4.6, 0.08, 3.4, 0, 0.04, 0, 0x102f38);
    for (const x of [-2, 0, 2]) for (const z of [-1.4, 1.4]) box(0, 0.34, 0.14, 0.34, x, 0.15, z, ACCENT);
    // 1: columns and beams
    for (const x of [-2, 0, 2]) for (const z of [-1.4, 1.4]) box(1, 0.12, 3.6, 0.12, x, 1.9, z, PAPER);
    for (const y of [1.3, 2.5, 3.7]) {
      for (const z of [-1.4, 1.4]) box(1, 4.12, 0.1, 0.1, 0, y, z, PAPER);
      for (const x of [-2, 0, 2]) box(1, 0.1, 0.1, 2.9, x, y, 0, PAPER);
    }
    // 2: floor slabs, walls and windows
    for (const y of [1.22, 2.42, 3.62]) box(2, 4.4, 0.12, 3.2, 0, y, 0, 0xba8759);
    for (const y of [0.65, 1.85, 3.05]) {
      box(2, 1.7, 1, 0.1, -1.05, y, -1.4, SLATE);
      box(2, 0.1, 1, 2.6, -2, y, 0, SLATE);
      box(2, 1.7, 1, 0.06, 1.05, y, 1.4, 0xe3c6a6, 0.4);
    }
    // 3: roof, entrance and trees
    box(3, 4.8, 0.18, 3.6, 0, 3.86, 0, ACCENT);
    box(3, 1.4, 0.5, 1.2, -0.9, 4.2, -0.5, PAPER);
    box(3, 1, 0.08, 0.9, 1.05, 0.95, 1.85, ACCENT);
    for (const [x, z] of [[3.2, 1.2], [3.4, -0.6], [-3.2, 1.6], [-0.4, 3]]) {
      box(3, 0.1, 0.5, 0.1, x, 0.25, z, PAPER);
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), new THREE.MeshLambertMaterial({ color: 0xba8759, flatShading: true }));
      crown.position.set(x, 0.8, z);
      stages[3].add(crown);
    }

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      const half = Math.max(3.9, 5.2 / (w / h));
      camera.left = -half * (w / h);
      camera.right = half * (w / h);
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let drag: number | null = null;
    let turn = 0;
    const down = (e: PointerEvent) => {
      drag = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag === null) return;
      turn += (e.clientX - drag) * 0.008;
      drag = e.clientX;
    };
    const up = () => (drag = null);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    const progress = [1, 0, 0, 0];
    let frame = 0;
    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      stages.forEach((group, i) => {
        const target = i <= stepRef.current ? 1 : 0;
        progress[i] += (target - progress[i]) * (reduced ? 1 : 0.07);
        group.visible = progress[i] > 0.01;
        // later stages drop into place from above
        group.position.y = i === 0 ? 0 : (1 - progress[i]) * 4;
      });
      model.rotation.y = turn + (reduced ? 0 : Math.sin(now / 4000) * 0.18);
      renderer.render(scene, camera);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(render);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh || o instanceof THREE.LineSegments)) return;
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };
  }, [reduced]);

  return <canvas ref={ref} role="img" aria-label="3D building model that grows with each step. Drag to rotate." />;
}
