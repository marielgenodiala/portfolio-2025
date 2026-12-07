"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Tabs.module.css";

interface Item {
  id: string;
  label: string;
  count?: number;
}

/** The one tab control of the page: a track with a pill that slides to the active item. */
export default function Tabs({ items, value, onChange, label }: { items: Item[]; value: string; onChange: (id: string) => void; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<React.CSSProperties>({ opacity: 0 });

  useEffect(() => {
    const el = track.current!;
    const place = () => {
      const active = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!active?.offsetWidth) return;
      setPill({ width: active.offsetWidth, height: active.offsetHeight, translate: `${active.offsetLeft}px ${active.offsetTop}px` });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={track} className={styles.tabs} role="group" aria-label={label}>
      <span className={styles.pill} style={pill} aria-hidden="true" data-skeleton />
      {items.map((item) => (
        <button key={item.id} type="button" aria-pressed={value === item.id} onClick={() => onChange(item.id)}>
          {item.label}
          {item.count !== undefined && <small>{item.count}</small>}
        </button>
      ))}
    </div>
  );
}
