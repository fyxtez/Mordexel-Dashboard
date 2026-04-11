import type { SymbolVolatility } from "@/types/symbol-stats";
import styles from "./VolatilitySummary.module.css";

interface VolatilitySummaryProps {
  data: SymbolVolatility;
}

interface Item {
  label: string;
  value: string;
  accent?: string;
}

export default function VolatilitySummary({ data }: VolatilitySummaryProps) {
  const items: Item[] = [
    { label: "Resolved", value: String(data.resolved_n) },
    { label: "Mean R (μ)", value: data.mean_r.toFixed(4), accent: "var(--color-info)" },
    { label: "StdDev (σ)", value: data.stddev_r.toFixed(4), accent: "var(--color-warning)" },
    { label: "μ/σ", value: data.stability.toFixed(4), accent: data.stability >= 0.5 ? "var(--color-positive)" : "var(--color-warning)" },
    { label: "Final Eq", value: `${data.final_equity.toFixed(2)}R`, accent: "var(--color-positive)" },
    { label: "Peak Eq", value: `${data.peak_equity.toFixed(2)}R` },
    { label: "Max DD", value: `${data.max_drawdown.toFixed(1)}R`, accent: "var(--color-danger)" },
    { label: "HHI", value: data.hhi.toFixed(4) },
  ];

  return (
    <div className={styles.row}>
      {items.map((item) => (
        <div key={item.label} className={styles.item}>
          <span className={styles.label}>{item.label}</span>
          <span className={styles.value} style={item.accent ? { color: item.accent } : undefined}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}