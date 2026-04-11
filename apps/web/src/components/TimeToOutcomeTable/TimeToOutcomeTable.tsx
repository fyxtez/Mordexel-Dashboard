import type { TimeToOutcomeRow } from "@/types/symbol-stats";
import styles from "./TimeToOutcomeTable.module.css";

interface TimeToOutcomeTableProps {
  rows: TimeToOutcomeRow[];
}

function fmtMinutes(value: number | null): string {
  if (value == null) return "—";
  return `${value}m`;
}

function fmtRatio(value: number | null): string {
  if (value == null) return "—";
  return value.toFixed(2);
}

function getRatioClass(value: number | null): string {
  if (value == null) return styles.ratioNeutral;
  if (value >= 3) return styles.ratioDanger;
  if (value <= 1.5) return styles.ratioGood;
  return styles.ratioNeutral;
}

export default function TimeToOutcomeTable({
  rows,
}: TimeToOutcomeTableProps) {
  return (
    <div className={styles.outer}>
      <div className={styles.wrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Symbol</th>
              <th className={styles.thRight}>→TP1</th>
              <th className={styles.thRight}>→TP2</th>
              <th className={styles.thRight}>→TP3</th>
              <th className={styles.thRight}>→SL</th>
              <th className={styles.thRight}>SL/TP1</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.symbol} className={styles.tr}>
                <td className={styles.td}>
                  <span className={styles.symbol}>{row.symbol}</span>
                </td>
                <td className={styles.tdRight}>{fmtMinutes(row.tp1_mins)}</td>
                <td className={styles.tdRight}>{fmtMinutes(row.tp2_mins)}</td>
                <td className={styles.tdRight}>{fmtMinutes(row.tp3_mins)}</td>
                <td className={`${styles.tdRight} ${styles.slCell}`}>
                  {fmtMinutes(row.sl_mins)}
                </td>
                <td className={`${styles.tdRight} ${getRatioClass(row.sl_tp1_ratio)}`}>
                  {fmtRatio(row.sl_tp1_ratio)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.footer}>
        Median minutes from trade open to each outcome.
      </div>
    </div>
  );
}