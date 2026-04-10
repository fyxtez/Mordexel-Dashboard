"use client";

import { useState, useMemo } from "react";
import type { TradeRecord } from "@/types/trades";
import TradeRow from "@/components/TradeRow";
import TradeFilters, { type TradeFilterState } from "@/components/TradeFilters";
import styles from "./Trades.module.css";

interface TradesProps {
  initialData: TradeRecord[];
}

export default function Trades({ initialData }: TradesProps) {
  const [filters, setFilters] = useState<TradeFilterState>({
    symbol: "ALL",
    timeframe: "ALL",
    status: "ALL",
  });

  const symbols = useMemo(() => {
    const set = new Set(initialData.map((t) => t.symbol));
    return Array.from(set).sort();
  }, [initialData]);

  const timeframes = useMemo(() => {
    const set = new Set(initialData.map((t) => t.timeframe));
    return Array.from(set).sort();
  }, [initialData]);

  const filtered = useMemo(() => {
    let result = initialData;
    if (filters.symbol !== "ALL") {
      result = result.filter((t) => t.symbol === filters.symbol);
    }
    if (filters.timeframe !== "ALL") {
      result = result.filter((t) => t.timeframe === filters.timeframe);
    }
    if (filters.status === "open") {
      result = result.filter((t) => !t.is_closed);
    } else if (filters.status === "closed") {
      result = result.filter((t) => t.is_closed);
    } else if (filters.status === "sl") {
      result = result.filter((t) => !!t.sl_at);
    }
    return result;
  }, [initialData, filters]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const ta = a.opened_at ? new Date(a.opened_at).getTime() : 0;
      const tb = b.opened_at ? new Date(b.opened_at).getTime() : 0;
      return tb - ta;
    });
  }, [filtered]);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>All Trades</h1>
        <span className={styles.badge}>{initialData.length} total</span>
      </div>

      <TradeFilters
        filters={filters}
        onChange={setFilters}
        symbols={symbols}
        timeframes={timeframes}
        totalCount={initialData.length}
        filteredCount={filtered.length}
      />

      <div className={styles.list}>
        {sorted.length === 0 && (
          <div className={styles.empty}>No trades match filters</div>
        )}
        {sorted.map((trade, i) => (
          <TradeRow key={`${trade.symbol}-${trade.opened_at}-${i}`} trade={trade} />
        ))}
      </div>
    </div>
  );
}