import { useState } from "react";
import type { SymbolVolatility } from "@/types/symbol-stats";
import styles from "./VolatilitySummary.module.css";

interface VolatilitySummaryProps {
  data: SymbolVolatility;
}

interface Item {
  label: string;
  value: string;
  accent?: string;
  tip: string;
}

export default function VolatilitySummary({ data }: VolatilitySummaryProps) {
  const [activeTip, setActiveTip] = useState<string | null>(null);

  const items: Item[] = [
    { label: "Resolved", value: String(data.resolved_n), tip: "Number of trades with a final outcome (TP3 or SL)" },
    { label: "Mean R (μ)", value: data.mean_r.toFixed(4), accent: "var(--color-info)", tip: "Average R gained per resolved trade" },
    { label: "StdDev (σ)", value: data.stddev_r.toFixed(4), accent: "var(--color-warning)", tip: "Standard deviation of R — how much results vary trade to trade" },
    { label: "μ/σ", value: data.stability.toFixed(4), accent: data.stability >= 0.5 ? "var(--color-positive)" : "var(--color-warning)", tip: "Stability ratio — higher means more consistent profits. Above 0.5 is strong" },
    { label: "Final Eq", value: `${data.final_equity.toFixed(2)}R`, accent: "var(--color-positive)", tip: "Total R accumulated from all resolved trades" },
    { label: "Peak Eq", value: `${data.peak_equity.toFixed(2)}R`, tip: "Highest equity point reached before any drawdowns" },
    { label: "Max DD", value: `${data.max_drawdown.toFixed(1)}R`, accent: "var(--color-danger)", tip: "Largest peak-to-trough equity drop in R units" },
    { label: "HHI", value: data.hhi.toFixed(4), tip: "Herfindahl index — trade concentration. Below 0.15 = well diversified across symbols" },
  ];

  return (
    <div className={styles.outer}>
      <div className={styles.row}>
        {items.map((item) => (
          <div
            key={item.label}
            className={styles.item}
            onMouseEnter={() => setActiveTip(item.tip)}
            onMouseLeave={() => setActiveTip(null)}
          >
            <span className={styles.label}>
              {item.label}
              <span className={styles.hint}>?</span>
            </span>
            <span className={styles.value} style={item.accent ? { color: item.accent } : undefined}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
      <div className={`${styles.tipFooter} ${activeTip ? styles.tipFooterActive : ""}`}>
        {activeTip ?? "Hover a metric for details"}
      </div>
    </div>
  );
}