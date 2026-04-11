"use client";

import { useState, useMemo } from "react";
import type { PathBucketTimeframe, SymbolPathBucketTimeframe } from "@/types/path-buckets";
import PathBucketCard from "@/components/PathBucketCard";
import SectionCard from "@/components/SectionCard";
import styles from "./PathBuckets.module.css";

interface PathBucketsProps {
  initialData: PathBucketTimeframe[];
  symbolData: SymbolPathBucketTimeframe[];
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

const EMPTY_BUCKETS = [
  { label: "SL_before_TP1", count: 0, pct: 0 },
  { label: "TP1_only", count: 0, pct: 0 },
  { label: "TP1_TP2_only", count: 0, pct: 0 },
  { label: "TP1_TP2_TP3", count: 0, pct: 0 },
  { label: "TP1_then_SL", count: 0, pct: 0 },
  { label: "TP2_then_SL", count: 0, pct: 0 },
  { label: "Unresolved", count: 0, pct: 0 },
];

const COMING_SOON: PathBucketTimeframe[] = [
  { timeframe: "2h", total: 0, buckets: EMPTY_BUCKETS },
  { timeframe: "4h", total: 0, buckets: EMPTY_BUCKETS },
];

export default function PathBuckets({ initialData, symbolData }: PathBucketsProps) {
  const symbols = useMemo(() => {
    const set = new Set<string>();
    symbolData.forEach((tf) => tf.symbols.forEach((s) => set.add(s.symbol)));
    return Array.from(set).sort();
  }, [symbolData]);

  const [activeSymbol, setActiveSymbol] = useState<string | null>(null);

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Path Buckets</h1>
      </div>

      {/* Overall */}
      <div className={styles.grid}>
        {initialData.map((tf) => (
          <PathBucketCard key={tf.timeframe} data={tf} />
        ))}
        {COMING_SOON.map((tf) => (
          <PathBucketCard key={tf.timeframe} data={tf} comingSoon />
        ))}
      </div>

      {/* Symbol breakdown */}
      <SectionCard title="Per Symbol">
        <div className={styles.selector}>
          {symbols.map((s) => {
            const color = SYMBOL_COLORS[s] ?? "var(--text-primary)";
            const isActive = activeSymbol === s;
            return (
              <button
                key={s}
                className={`${styles.symChip} ${isActive ? styles.symActive : ""}`}
                style={isActive ? { borderColor: color, color, background: `${color}18` } : undefined}
                onClick={() => setActiveSymbol(isActive ? null : s)}
              >
                {s.replace("USDT", "")}
              </button>
            );
          })}
        </div>

        {activeSymbol && (
          <div className={styles.grid}>
            {symbolData.map((tf) => {
              const sym = tf.symbols.find((s) => s.symbol === activeSymbol);
              if (!sym) return null;
              return (
                <PathBucketCard
                  key={tf.timeframe}
                  data={{
                    timeframe: `${tf.timeframe} · ${activeSymbol.replace("USDT", "")}`,
                    total: sym.total,
                    buckets: sym.buckets,
                  }}
                />
              );
            })}
          </div>
        )}

        {!activeSymbol && (
          <div className={styles.hint}>Select a symbol to see its path breakdown</div>
        )}
      </SectionCard>
    </div>
  );
}