"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { lockScroll } from "../hooks";
import styles from "./Lightbox.module.css";

interface Props {
  images: string[];
  index: number;
  label: string;
  onIndex: (i: number) => void;
  onClose: () => void;
  downloadable?: boolean;
}

export default function Lightbox({ images, index, label, onIndex, onClose, downloadable }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const startX = useRef(0);
  const many = images.length > 1;
  const step = (d: number) => onIndex((index + d + images.length) % images.length);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    closeRef.current?.focus();
    return () => {
      unlock();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") step(1);
      if (many && e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        const dx = e.clientX - startX.current;
        if (many && Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={images[index]} alt={`${label} ${index + 1}`} draggable={false} />
      <button ref={closeRef} className={styles.close} type="button" onClick={onClose} aria-label="Close">×</button>
      <div className={styles.bar}>
        {many && <button type="button" onClick={() => step(-1)} aria-label="Previous">←</button>}
        {many && <span>{index + 1} / {images.length}</span>}
        {many && <button type="button" onClick={() => step(1)} aria-label="Next">→</button>}
        {downloadable && <a href={images[index]} download>Download</a>}
      </div>
    </div>,
    document.querySelector(".v2") ?? document.body,
  );
}
