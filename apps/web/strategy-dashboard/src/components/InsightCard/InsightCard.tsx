import styles from "./InsightCard.module.css";

export interface InsightStat {
  label: string;
  value: string;
  accent?: string;
}

interface InsightCardProps {
  title: string;
  stats: InsightStat[];
}

export default function InsightCard({ title, stats }: InsightCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.icon}>⚡</span>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.statLabel}>{s.label}</span>
            <span className={styles.statValue} style={s.accent ? { color: s.accent } : undefined}>
              {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
