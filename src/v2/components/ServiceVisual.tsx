import { services } from "../data/services";
import styles from "./ServiceVisual.module.css";

const blocks = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />);
const sizes = { website: 6, app: 9, design: 5, store: 6, speed: 5, support: 4 };

/** Small drawn mock-up for each service; shapes only. */
export default function ServiceVisual({ kind }: { kind: (typeof services)[number]["visual"] }) {
  return (
    <div className={styles.frame} aria-hidden="true">
      <div className={styles.bar}><span /><span /><span /></div>
      <div className={styles[kind]}>{blocks(sizes[kind])}</div>
    </div>
  );
}
