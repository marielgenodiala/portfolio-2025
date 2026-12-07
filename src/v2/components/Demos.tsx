"use client";

import { useState } from "react";
import styles from "./Demos.module.css";

function Window({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.win}>
      <div className={styles.bar}><i /><i /><i /><span>Interactive preview · sample data</span></div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}

function Arangkada() {
  const [vehicles, setVehicles] = useState([false, true, false]); // true = rented
  const [total, setTotal] = useState(500);
  const toggle = (i: number) => {
    if (!vehicles[i]) setTotal(total + 500);
    setVehicles(vehicles.map((v, j) => (j === i ? !v : v)));
  };
  return (
    <Window>
      <h4>Vehicles <button type="button" className={styles.mini} disabled={vehicles.length >= 6} onClick={() => setVehicles([...vehicles, false])}>+ Post vehicle</button></h4>
      {vehicles.map((rented, i) => (
        <div key={i} className={styles.row}>
          <span>Jeepney 0{i + 1}</span>
          <button type="button" className={`${styles.chip} ${rented ? styles.rented : ""}`} onClick={() => toggle(i)} aria-label={`Jeepney 0${i + 1} is ${rented ? "rented" : "available"}. Click to change.`}>
            {rented ? "Rented" : "Available"}
          </button>
        </div>
      ))}
      <div className={styles.total}><span>Payments collected</span><span>₱{total.toLocaleString("en-US")}</span></div>
    </Window>
  );
}

const DIRTY = [
  ["  juan DELA cruz ", "JUAN@MAIL.COM", "cebu  city"],
  ["maria santos", "maria@mail.com", ""],
  ["  PEDRO reyes", "pedro@mail.com ", "Cebu City"],
  ["maria santos", "maria@mail.com", ""],
];
const titleCase = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const CLEAN = DIRTY.map(([n, e, c]) => [titleCase(n), e.trim().toLowerCase(), c.trim() ? titleCase(c) : "Unknown"]).filter(
  (row, i, all) => all.findIndex((r) => r[0] === row[0] && r[1] === row[1]) === i,
);

function DataMate() {
  const [clean, setClean] = useState(false);
  const rows = clean ? CLEAN : DIRTY.map((r) => r.map((v) => (v || "(empty)").replace(/ /g, "·")));
  return (
    <Window>
      <h4>
        <span className={styles.status} role="status">{clean ? "Clean · 1 duplicate removed" : "4 problems found"}</span>
        <button type="button" className={styles.mini} onClick={() => setClean(!clean)}>{clean ? "Reset" : "Clean data"}</button>
      </h4>
      <div className={styles.scroll}>
        <table className={clean ? undefined : styles.dirty}>
          <thead><tr><th>Name</th><th>Email</th><th>City</th></tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </Window>
  );
}

export const demos: Record<string, React.ComponentType> = { Arangkada, DataMate };
