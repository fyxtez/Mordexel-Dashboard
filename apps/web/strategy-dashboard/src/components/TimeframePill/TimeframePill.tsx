import type { Timeframe } from "@/types";
import styles from "./TimeframePill.module.css";

interface TimeframePillProps {
  active: Timeframe;
  onChange: (tf: Timeframe) => void;
}

const OPTIONS: Timeframe[] = ["30m", "1h"];

export default function TimeframePill({ active, onChange }: TimeframePillProps) {
  return (
    <div className={styles.wrapper}>
      {OPTIONS.map((tf) => (
        <button
          key={tf}
          className={`${styles.pill} ${active === tf ? styles.active : ""}`}
          onClick={() => onChange(tf)}
        >
          {tf}
        </button>
      ))}
    </div>
  );
}
