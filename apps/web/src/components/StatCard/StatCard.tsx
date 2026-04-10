import styles from "./StatCard.module.css";

interface StatCardProps {
  label: string;
  value: string;
  accent?: string;
  sub?: string;
}

export default function StatCard({ label, value, accent, sub }: StatCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value} style={accent ? { color: accent } : undefined}>
        {value}
      </span>
      {sub && <span className={styles.sub}>{sub}</span>}
    </div>
  );
}
