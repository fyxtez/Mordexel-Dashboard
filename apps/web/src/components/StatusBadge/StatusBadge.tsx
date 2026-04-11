import type { TradeRecord } from "@/types/trades";
import styles from "./StatusBadge.module.css";
import { getTradeLifecycleStatus, type TradeLifecycleStatus } from "@/types/trades-status";

const STATUS_LABELS: Record<TradeLifecycleStatus, string> = {
  live: "LIVE",
  tp3: "TP3",
  sl: "SL",
  stale: "STALE",
};

interface StatusBadgeProps {
  trade: TradeRecord;
}

export default function StatusBadge({ trade }: StatusBadgeProps) {
  const status = getTradeLifecycleStatus(trade);

  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {status === "live" && <span className={styles.dot} />}
      {STATUS_LABELS[status]}
    </span>
  );
}