import styles from "./TimeframeStatCard.module.css";

interface StatRow {
  label: string;
  count: number;
  pct: number;
  color: string;
}

interface TimeframeStatCardProps {
  timeframe: string;
  total: number;
  rows: StatRow[];
  comingSoon?: boolean;
}

export default function TimeframeStatCard({
  timeframe,
  total,
  rows,
  comingSoon = false,
}: TimeframeStatCardProps) {
  return (
    <div className={`${styles.card} ${comingSoon ? styles.disabled : ""}`}>
      {comingSoon && <div className={styles.overlay}>Coming Soon</div>}

      <div className={styles.header}>
        <span className={styles.tf}>{timeframe}</span>
        <span className={styles.total}>{total} trades</span>
      </div>

      <div className={styles.bars}>
        {rows.map((r) => (
          <div key={r.label} className={styles.row}>
            <div className={styles.rowMeta}>
              <span className={styles.rowLabel}>{r.label}</span>
              <span className={styles.rowValue}>
                <span className={styles.rowCount}>{r.count}</span>
                <span className={styles.rowPct} style={{ color: r.color }}>
                  {r.pct.toFixed(1)}%
                </span>
              </span>
            </div>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ width: `${r.pct}%`, background: r.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}