import type { ModelEquityTimeframe } from "@/types/model-equity";
import styles from "./ModelEquityCard.module.css";

interface ModelEquityCardProps {
  data: ModelEquityTimeframe;
  comingSoon?: boolean;
}

const MODEL_COLORS: Record<string, string> = {
  tp1_first: "#64748b",
  ladder_333: "#6366f1",
  tp2_first: "#3b82f6",
  tp2_tp3_split: "#22c55e",
};

export default function ModelEquityCard({ data, comingSoon = false }: ModelEquityCardProps) {
  const maxFinal = Math.max(...data.rows.map((r) => r.final_equity), 1);
  const maxPeak = Math.max(...data.rows.map((r) => r.peak_equity), 1);

  return (
    <div className={`${styles.card} ${comingSoon ? styles.disabled : ""}`}>
      {comingSoon && <div className={styles.overlay}>Coming Soon</div>}

      <div className={styles.header}>
        <span className={styles.tf}>{data.timeframe}</span>
      </div>

      <div className={styles.rows}>
        {data.rows.map((row) => {
          const color = MODEL_COLORS[row.model] ?? "var(--text-muted)";
          const finalPct = (row.final_equity / maxPeak) * 100;
          const peakPct = (row.peak_equity / maxPeak) * 100;

          return (
            <div key={row.model} className={styles.row}>
              <div className={styles.rowHeader}>
                <span className={styles.modelLabel} style={{ color }}>
                  {row.model_label}
                </span>
              </div>

              {/* Dual bar: peak (dim) + final (solid) */}
              <div className={styles.barTrack}>
                <div
                  className={styles.barPeak}
                  style={{ width: `${comingSoon ? 0 : peakPct}%`, background: color, opacity: 0.2 }}
                />
                <div
                  className={styles.barFinal}
                  style={{ width: `${comingSoon ? 0 : finalPct}%`, background: color }}
                />
              </div>

              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Final</span>
                  <span className={styles.statValue} style={{ color }}>
                    {comingSoon ? "—" : `${row.final_equity.toFixed(2)}R`}
                  </span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Peak</span>
                  <span className={styles.statValue}>
                    {comingSoon ? "—" : `${row.peak_equity.toFixed(2)}R`}
                  </span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Max DD</span>
                  <span className={styles.statValue} style={{ color: "var(--color-danger)" }}>
                    {comingSoon ? "—" : `${row.max_drawdown.toFixed(1)}R`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}