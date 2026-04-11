import styles from "./SignalDistributionCard.module.css";

export interface SignalDistributionRow {
  symbol: string;
  count: number;
  pct: number;
}

interface SignalDistributionCardProps {
  rows: SignalDistributionRow[];
  total: number;
}

function shortSymbol(symbol: string): string {
  return symbol.replace(/USDT$/, "");
}

export default function SignalDistributionCard({
  rows,
  total,
}: SignalDistributionCardProps) {
  return (
    <div className={styles.outer}>
      <div className={styles.summaryRow}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Tracked Symbols</span>
          <span className={styles.summaryValue}>{rows.length}</span>
        </div>

        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Total Signals</span>
          <span className={styles.summaryValue}>{total}</span>
        </div>

        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Top Symbol</span>
          <span className={styles.summaryValue}>
            {rows[0] ? shortSymbol(rows[0].symbol) : "—"}
          </span>
        </div>
      </div>

      <div className={styles.wrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Symbol</th>
              <th className={styles.thRight}>Signals</th>
              <th className={styles.thRight}>Share</th>
              <th className={styles.th}>Distribution</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.symbol} className={styles.tr}>
                <td className={styles.td}>
                  <span className={styles.symbol}>{row.symbol}</span>
                </td>

                <td className={styles.tdRight}>{row.count}</td>

                <td className={styles.tdRight}>{row.pct.toFixed(2)}%</td>

                <td className={styles.td}>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{ width: `${Math.max(row.pct, 2)}%` }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.footer}>
        Dataset split by symbol across all trades.
      </div>
    </div>
  );
}