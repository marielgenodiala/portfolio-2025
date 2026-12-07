"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import { lockScroll } from "../hooks";
import styles from "./Modal.module.css";

/** Window over the page with a fixed title bar; only its body scrolls. */
export default function Modal({ title, accent, onClose, children }: { title: string; accent: string; onClose: () => void; children: React.ReactNode }) {
  const close = useRef<HTMLButtonElement>(null);
  const latest = useRef(onClose);
  latest.current = onClose;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    close.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      // Escape belongs to the photo viewer while it is open on top of this window
      if (e.key === "Escape" && document.querySelectorAll('.v2 [role="dialog"]').length === 1) latest.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlock();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.window} role="dialog" aria-modal="true" aria-label={`${title} ${accent}`}>
        <div className={styles.bar}>
          <p>{title} <em>{accent}</em></p>
          <button ref={close} type="button" onClick={onClose} aria-label="Close"><IoClose aria-hidden="true" /></button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    document.querySelector(".v2") ?? document.body,
  );
}
