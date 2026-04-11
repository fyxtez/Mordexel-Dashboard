import type { ExpectancyEntry } from "@/types/expectancy-stats";
import styles from "./ExpectancyCard.module.css";

interface ExpectancyCardProps {
  entry: ExpectancyEntry;
  comingSoon?: boolean;
}

interface MetricDef {
  label: string;
  value: string;
  accent?: string;
}

export default function ExpectancyCard({ entry, comingSoon = false }: ExpectancyCardProps) {
  const e = entry;

  const winRate = e.resolved_trades > 0
    ? (((e.resolved_trades - e.losing_trades) / e.resolved_trades) * 100).toFixed(1)
    : "0.0";

  const primary: MetricDef[] = [
    { label: "Total R", value: `${e.total_r.toFixed(3)}R`, accent: "var(--color-positive)" },
    { label: "Expectancy", value: `${e.expectancy_per_trade.toFixed(3)}R`, accent: "var(--color-info)" },
    { label: "Win Rate", value: `${winRate}%`, accent: "var(--color-positive)" },
  ];

  const detail: MetricDef[] = [
    { label: "Total Trades", value: String(e.total_trades) },
    { label: "Resolved", value: String(e.resolved_trades) },
    { label: "Unresolved", value: `${e.unresolved} (${e.unresolved_pct.toFixed(1)}%)` },
    { label: "Losing", value: `${e.losing_trades} (${e.losing_pct.toFixed(1)}%)` },
    { label: "Max Win Streak", value: String(e.max_win_streak), accent: "var(--color-positive)" },
    { label: "Max Loss Streak", value: String(e.max_loss_streak), accent: "var(--color-danger)" },
    { label: "Avg Win Streak", value: e.avg_win_streak.toFixed(2) },
    { label: "Avg Loss Streak", value: e.avg_loss_streak.toFixed(2) },
  ];

  return (
    <div className={`${styles.card} ${comingSoon ? styles.disabled : ""}`}>
      {comingSoon && <div className={styles.overlay}>Coming Soon</div>}

      <div className={styles.header}>
        <span className={styles.tf}>{e.timeframe}</span>
        <span className={styles.trades}>{comingSoon ? "—" : `${e.resolved_trades} resolved`}</span>
      </div>

      <div className={styles.primaryRow}>
        {primary.map((m) => (
          <div key={m.label} className={styles.primaryStat}>
            <span className={styles.primaryLabel}>{m.label}</span>
            <span className={styles.primaryValue} style={m.accent ? { color: m.accent } : undefined}>
              {comingSoon ? "—" : m.value}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.divider} />

      <div className={styles.detailGrid}>
        {detail.map((m) => (
          <div key={m.label} className={styles.detailStat}>
            <span className={styles.detailLabel}>{m.label}</span>
            <span className={styles.detailValue} style={m.accent ? { color: m.accent } : undefined}>
              {comingSoon ? "—" : m.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}