import type { TradeRecord } from "@/types/trades";
import StatusBadge from "@/components/StatusBadge";
import styles from "./TradeRow.module.css";

interface TradeRowProps {
  trade: TradeRecord;
}

function trimPrice(raw: string): string {
  const n = parseFloat(raw);
  if (isNaN(n)) return raw;
  if (n < 0.01) return n.toPrecision(4);
  if (n < 1) return n.toFixed(5).replace(/0+$/, "").replace(/\.$/, "");
  if (n < 100) return n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  return n.toFixed(2);
}

function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  const mo = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${mo}-${day} ${hh}:${mm}`;
}

function elapsed(from: string | null, to: string | null): string {
  if (!from) return "—";
  const start = new Date(from).getTime();
  const end = to ? new Date(to).getTime() : Date.now();
  const mins = Math.floor((end - start) / 60000);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const rm = mins % 60;
  if (hrs < 24) return `${hrs}h ${rm}m`;
  const days = Math.floor(hrs / 24);
  return `${days}d ${hrs % 24}h`;
}

function furthestTp(trade: TradeRecord): string | null {
  if (trade.tp3_at) return trade.tp3_at;
  if (trade.tp2_at) return trade.tp2_at;
  if (trade.tp1_at) return trade.tp1_at;
  if (trade.sl_at) return trade.sl_at;
  return null;
}

const SYMBOL_COLORS: Record<string, string> = {
  ADAUSDT: "#3B82F6",
  TRXUSDT: "#F59E0B",
  SOLUSDT: "#8B5CF6",
  XRPUSDT: "#6366F1",
  BNBUSDT: "#F97316",
  ETHUSDT: "#06B6D4",
  BTCUSDT: "#EF4444",
};

export default function TradeRow({ trade }: TradeRowProps) {
  const symColor = SYMBOL_COLORS[trade.symbol] ?? "var(--text-primary)";
  const endTime = furthestTp(trade);

  return (
    <div className={styles.row}>
      <div className={styles.left}>
        <div className={styles.symbolRow}>
          <span className={styles.symbol} style={{ color: symColor }}>
            {trade.symbol.replace("USDT", "")}
          </span>
          <span className={styles.tf}>{trade.timeframe}</span>
          <span
            className={`${styles.sideBadge} ${trade.side === "Long" ? styles.long : styles.short
              }`}
          >
            {trade.side === "Long" ? "LONG" : "SHORT"}
          </span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>Entry</span>
          <span className={styles.priceValue}>{trimPrice(trade.entry)}</span>
          <span className={styles.priceSep}>→</span>
          <span className={styles.priceLabel}>SL</span>
          <span className={styles.priceValue} style={{ color: "var(--color-danger)" }}>
            {trimPrice(trade.stop_loss)}
          </span>
        </div>
      </div>

      <div className={styles.center}>
        <div className={styles.tpTrack}>
          {(["tp1_at", "tp2_at", "tp3_at"] as const).map((key, i) => {
            const hit = !!trade[key];
            return (
              <div key={key} className={styles.tpStep}>
                <div
                  className={`${styles.tpDot} ${hit ? styles.tpHit : styles.tpMiss}`}
                  style={hit ? { background: i === 0 ? "#a3e635" : i === 1 ? "#22c55e" : "#4ade80" } : undefined}
                />
                <span className={`${styles.tpLabel} ${hit ? styles.tpLabelHit : ""}`}>
                  TP{i + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.right}>
        <StatusBadge trade={trade} />
        <div className={styles.timeInfo}>
          <span className={styles.timeLabel}>{fmtDate(trade.opened_at)}</span>
          <span className={styles.timeDuration}>{elapsed(trade.opened_at, endTime)}</span>
        </div>
      </div>
    </div>
  );
}