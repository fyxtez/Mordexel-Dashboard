import type { SymbolModelBlock } from "@/types/symbol-model-comparison";
import styles from "./SymbolModelCard.module.css";

interface SymbolModelCardProps {
  data: SymbolModelBlock;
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

const MODEL_COLORS: Record<string, string> = {
  tp1_first: "#64748b",
  ladder_333: "#6366f1",
  tp2_first: "#3b82f6",
  tp2_tp3_split: "#22c55e",
};

function rColor(r: number): string {
  if (r >= 0.5) return "var(--color-positive)";
  if (r > 0) return "#a3e635";
  if (r === 0) return "var(--text-muted)";
  return "var(--color-danger)";
}

function wrColor(wr: number): string {
  if (wr >= 80) return "var(--color-positive)";
  if (wr >= 70) return "#a3e635";
  if (wr >= 60) return "var(--color-warning)";
  return "var(--color-danger)";
}

export default function SymbolModelCard({ data }: SymbolModelCardProps) {
  const symColor = SYMBOL_COLORS[data.symbol] ?? "var(--text-primary)";
  const maxR = Math.max(...data.rows.map((r) => r.total_r), 0.1);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.symbol} style={{ color: symColor }}>
          {data.symbol.replace("USDT", "")}
        </span>
        <span className={styles.total}>{data.rows[0]?.total ?? 0} trades</span>
      </div>

      <div className={styles.models}>
        {data.rows.map((row) => {
          const color = MODEL_COLORS[row.model] ?? "var(--text-muted)";
          const barPct = maxR > 0 ? Math.max(0, (row.total_r / maxR) * 100) : 0;

          return (
            <div key={row.model} className={styles.modelRow}>
              <div className={styles.modelHeader}>
                <span className={styles.modelLabel} style={{ color }}>
                  {row.model_label}
                </span>
                <span className={styles.modelR} style={{ color: rColor(row.avg_r_resolved) }}>
                  {row.total_r.toFixed(2)}R
                </span>
              </div>

              <div className={styles.barTrack}>
                <div
                  className={styles.barFill}
                  style={{ width: `${barPct}%`, background: color }}
                />
              </div>

              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>WR</span>
                  <span className={styles.statValue} style={{ color: wrColor(row.wr_pct) }}>
                    {row.wr_pct.toFixed(1)}%
                  </span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Avg/Res</span>
                  <span className={styles.statValue} style={{ color: rColor(row.avg_r_resolved) }}>
                    {row.avg_r_resolved.toFixed(3)}
                  </span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Avg/All</span>
                  <span className={styles.statValue} style={{ color: rColor(row.avg_r_all) }}>
                    {row.avg_r_all.toFixed(3)}
                  </span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>W/L</span>
                  <span className={styles.statValue}>
                    {row.wins}/{row.losses}
                  </span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Unres</span>
                  <span className={styles.statValue}>
                    {row.unresolved}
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