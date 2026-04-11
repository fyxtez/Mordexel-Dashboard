import styles from "./TradeFilters.module.css";

export interface TradeFilterState {
  symbol: string;
  timeframe: string;
  status: string;
}

interface TradeFiltersProps {
  filters: TradeFilterState;
  onChange: (filters: TradeFilterState) => void;
  symbols: string[];
  timeframes: string[];
  totalCount: number;
  filteredCount: number;
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      className={`${styles.chip} ${active ? styles.chipActive : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default function TradeFilters({
  filters,
  onChange,
  symbols,
  timeframes,
  totalCount,
  filteredCount,
}: TradeFiltersProps) {
  const setSymbol = (s: string) => onChange({ ...filters, symbol: s });
  const setTf = (t: string) => onChange({ ...filters, timeframe: t });
  const setStatus = (s: string) => onChange({ ...filters, status: s });

  return (
    <div className={styles.wrapper}>
      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>Symbol</span>
        <div className={styles.chips}>
          <FilterChip label="All" active={filters.symbol === "ALL"} onClick={() => setSymbol("ALL")} />
          {symbols.map((s) => (
            <FilterChip
              key={s}
              label={s.replace("USDT", "")}
              active={filters.symbol === s}
              onClick={() => setSymbol(s)}
            />
          ))}
        </div>
      </div>

      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>TF</span>
        <div className={styles.chips}>
          <FilterChip label="All" active={filters.timeframe === "ALL"} onClick={() => setTf("ALL")} />
          {timeframes.map((t) => (
            <FilterChip key={t} label={t} active={filters.timeframe === t} onClick={() => setTf(t)} />
          ))}
        </div>
      </div>

      <div className={styles.filterRow}>
        <span className={styles.filterLabel}>Status</span>
        <div className={styles.chips}>
          <FilterChip label="All" active={filters.status === "ALL"} onClick={() => setStatus("ALL")} />
<FilterChip label="Live" active={filters.status === "live"} onClick={() => setStatus("live")} />
<FilterChip label="TP3" active={filters.status === "tp3"} onClick={() => setStatus("tp3")} />
<FilterChip label="SL" active={filters.status === "sl"} onClick={() => setStatus("sl")} />
<FilterChip label="Stale" active={filters.status === "stale"} onClick={() => setStatus("stale")} />
        </div>
      </div>

      <div className={styles.count}>
        {filteredCount === totalCount
          ? `${totalCount} trades`
          : `${filteredCount} / ${totalCount} trades`}
      </div>
    </div>
  );
}