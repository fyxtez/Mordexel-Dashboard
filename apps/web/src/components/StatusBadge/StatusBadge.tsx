import type { TradeRecord } from "@/types/trades";
import styles from "./StatusBadge.module.css";

type TradeStatus = "live" | "tp1" | "tp2" | "tp3" | "sl" | "pending";

function resolveStatus(trade: TradeRecord): TradeStatus {
  if (trade.sl_at) return "sl";
  if (trade.tp3_at) return "tp3";
  if (trade.tp2_at) return "tp2";
  if (trade.tp1_at) return "tp1";
  if (trade.opened_at && !trade.first_outcome) return "live";
  return "pending";
}

const STATUS_LABELS: Record<TradeStatus, string> = {
  live: "LIVE",
  tp1: "TP1",
  tp2: "TP2",
  tp3: "TP3",
  sl: "SL",
  pending: "PENDING",
};

interface StatusBadgeProps {
  trade: TradeRecord;
}

export default function StatusBadge({ trade }: StatusBadgeProps) {
  const status = resolveStatus(trade);
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {status === "live" && <span className={styles.dot} />}
      {STATUS_LABELS[status]}
    </span>
  );
}