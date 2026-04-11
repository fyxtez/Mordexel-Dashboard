import styles from "./TrendIndicator.module.css";

interface TrendIndicatorProps {
  direction: "up" | "down" | "flat";
  label: string;
}

// TODO
const ICONS: Record<string, string> = {
  up: "↑",
  down: "↓",
  flat: "→",
};

export default function TrendIndicator({ direction, label }: TrendIndicatorProps) {
  return (
    <div className={`${styles.wrapper} ${styles[direction]}`}>
      <span className={styles.icon}>{ICONS[direction]}</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
