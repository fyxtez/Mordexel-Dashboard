import type { SymbolRow } from "@/types/symbol-stats";
import styles from "./SymbolTable.module.css";

interface SymbolTableProps {
  rows: SymbolRow[];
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

function pctColor(pct: number, thresholds: [number, number] = [70, 50]): string {
  if (pct >= thresholds[0]) return "var(--color-positive)";
  if (pct >= thresholds[1]) return "#a3e635";
  if (pct >= 40) return "var(--color-warning)";
  return "var(--color-danger)";
}

function rColor(r: number): string {
  if (r >= 0.5) return "var(--color-positive)";
  if (r > 0) return "#a3e635";
  if (r === 0) return "var(--text-muted)";
  return "var(--color-danger)";
}

const COLUMNS = [
  { key: "symbol", label: "Symbol", align: "left" as const },
  { key: "total", label: "N", align: "right" as const },
  { key: "tp1_pct", label: "TP1%", align: "right" as const },
  { key: "tp2_pct", label: "TP2%", align: "right" as const },
  { key: "tp3_pct", label: "TP3%", align: "right" as const },
  { key: "sl_pct", label: "SL%", align: "right" as const },
  { key: "wr_pct", label: "WR%", align: "right" as const },
  { key: "exp_r", label: "Exp(R)", align: "right" as const },
  { key: "p_tp2_given_tp1", label: "P(2|1)", align: "right" as const },
  { key: "p_tp3_given_tp2", label: "P(3|2)", align: "right" as const },
  { key: "trade_share_pct", label: "Share%", align: "right" as const },
  { key: "r_share_pct", label: "R%", align: "right" as const },
  { key: "mu_sigma", label: "μ/σ", align: "right" as const },
];

export default function SymbolTable({ rows }: SymbolTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th key={col.key} className={styles.th} style={{ textAlign: col.align }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.symbol} className={styles.tr}>
              <td className={styles.td}>
                <span className={styles.symbol} style={{ color: SYMBOL_COLORS[row.symbol] ?? "var(--text-primary)" }}>
                  {row.symbol.replace("USDT", "")}
                </span>
              </td>
              <td className={styles.tdRight}>{row.total}</td>
              <td className={styles.tdRight} style={{ color: pctColor(row.tp1_pct) }}>{row.tp1_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: pctColor(row.tp2_pct, [55, 40]) }}>{row.tp2_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: pctColor(row.tp3_pct, [45, 35]) }}>{row.tp3_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: row.sl_pct > 30 ? "var(--color-danger)" : "var(--text-secondary)" }}>{row.sl_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: pctColor(row.wr_pct) }}>{row.wr_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: rColor(row.exp_r) }}>{row.exp_r.toFixed(3)}</td>
              <td className={styles.tdRight}>{row.p_tp2_given_tp1.toFixed(1)}</td>
              <td className={styles.tdRight}>{row.p_tp3_given_tp2.toFixed(1)}</td>
              <td className={styles.tdRight}>{row.trade_share_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: rColor(row.r_share_pct / 10) }}>{row.r_share_pct.toFixed(1)}</td>
              <td className={styles.tdRight} style={{ color: rColor(row.mu_sigma) }}>{row.mu_sigma.toFixed(3)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}