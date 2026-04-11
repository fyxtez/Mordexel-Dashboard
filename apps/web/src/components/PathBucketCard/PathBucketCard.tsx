import type { PathBucketTimeframe } from "@/types/path-buckets";
import styles from "./PathBucketCard.module.css";

interface PathBucketCardProps {
  data: PathBucketTimeframe;
  comingSoon?: boolean;
}

const BUCKET_COLORS: Record<string, string> = {
  TP1_TP2_TP3: "#4ade80",
  TP1_TP2_only: "#22c55e",
  TP1_only: "#a3e635",
  SL_before_TP1: "#ef4444",
  TP1_then_SL: "#f97316",
  TP2_then_SL: "#f59e0b",
  Unresolved: "#475569",
};

const BUCKET_LABELS: Record<string, string> = {
  TP1_TP2_TP3: "Full TP3",
  TP1_TP2_only: "TP2 Exit",
  TP1_only: "TP1 Exit",
  SL_before_TP1: "Stopped Out",
  TP1_then_SL: "TP1 → SL",
  TP2_then_SL: "TP2 → SL",
  Unresolved: "Unresolved",
};

export default function PathBucketCard({ data, comingSoon = false }: PathBucketCardProps) {
  // Filter out 0% buckets for the stacked bar, keep all for the legend
  const visibleBuckets = data.buckets.filter((b) => b.pct > 0);

  return (
    <div className={`${styles.card} ${comingSoon ? styles.disabled : ""}`}>
      {comingSoon && <div className={styles.overlay}>Coming Soon</div>}

      <div className={styles.header}>
        <span className={styles.tf}>{data.timeframe}</span>
        <span className={styles.total}>{comingSoon ? "—" : `${data.total} trades`}</span>
      </div>

      {/* Stacked bar */}
      <div className={styles.barTrack}>
        {!comingSoon &&
          visibleBuckets.map((b) => (
            <div
              key={b.label}
              className={styles.barSegment}
              style={{
                width: `${b.pct}%`,
                background: BUCKET_COLORS[b.label] ?? "var(--text-dim)",
              }}
              title={`${BUCKET_LABELS[b.label] ?? b.label}: ${b.pct.toFixed(1)}%`}
            >
              {b.pct > 7 && (
                <span className={styles.barLabel}>{b.pct.toFixed(0)}%</span>
              )}
            </div>
          ))}
      </div>

      {/* Legend rows */}
      <div className={styles.rows}>
        {data.buckets.map((b) => {
          const color = BUCKET_COLORS[b.label] ?? "var(--text-dim)";
          const displayLabel = BUCKET_LABELS[b.label] ?? b.label;
          return (
            <div key={b.label} className={styles.row}>
              <div className={styles.rowLeft}>
                <span className={styles.dot} style={{ background: color }} />
                <span className={styles.rowLabel}>{displayLabel}</span>
              </div>
              <div className={styles.rowRight}>
                <span className={styles.rowCount}>{comingSoon ? "—" : b.count}</span>
                <span className={styles.rowPct} style={{ color }}>
                  {comingSoon ? "—" : `${b.pct.toFixed(1)}%`}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}