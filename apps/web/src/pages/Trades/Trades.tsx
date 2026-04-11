"use client";

import { useState, useMemo } from "react";
import type { TradeRecord } from "@/types/trades";
import TradeRow from "@/components/TradeRow";
import TradeFilters, { type TradeFilterState } from "@/components/TradeFilters";
import styles from "./Trades.module.css";
import { getTradeLifecycleStatus } from "@/types/trades-status";

interface TradesProps {
  allTrades: TradeRecord[];
}

export default function Trades({ allTrades }: TradesProps) {
  const [filters, setFilters] = useState<TradeFilterState>({
    symbol: "ALL",
    timeframe: "ALL",
    status: "ALL",
  });

  const trades = useMemo(() => {
    return allTrades.filter((t) => t.timeframe === "30m");
  }, [allTrades]);

  const symbols = useMemo(() => {
    const set = new Set(trades.map((t) => t.symbol));
    return Array.from(set).sort();
  }, [trades]);

  const timeframes = useMemo(() => {
    const set = new Set(trades.map((t) => t.timeframe));
    return Array.from(set).sort();
  }, [trades]);

  const filtered = useMemo(() => {
    let result = trades;

    if (filters.symbol !== "ALL") {
      result = result.filter((t) => t.symbol === filters.symbol);
    }

    if (filters.timeframe !== "ALL") {
      result = result.filter((t) => t.timeframe === filters.timeframe);
    }


if (filters.status !== "ALL") {
  result = result.filter((t) => getTradeLifecycleStatus(t) === filters.status);
}
    return result;
  }, [trades, filters]);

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
        <span className={styles.badge}>{trades.length} total</span>
      </div>

      <TradeFilters
        filters={filters}
        onChange={setFilters}
        symbols={symbols}
        timeframes={timeframes}
        totalCount={trades.length}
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