"use client";

import { useState, useMemo } from "react";
import type { SymbolModelTimeframe } from "@/types/symbol-model-comparison";
import SymbolModelCard from "@/components/SymbolModelCard";
import SectionCard from "@/components/SectionCard";
import styles from "./SymbolModels.module.css";

interface SymbolModelsProps {
  initialData: SymbolModelTimeframe[];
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

const COMING_SOON_TFS = ["2h", "4h"];

export default function SymbolModels({ initialData }: SymbolModelsProps) {
  // Derive unique symbols from the data
  const symbols = useMemo(() => {
    const set = new Set<string>();
    initialData.forEach((tf) => tf.symbols.forEach((s) => set.add(s.symbol)));
    return Array.from(set).sort();
  }, [initialData]);

  const [activeSymbol, setActiveSymbol] = useState<string>(symbols[0] ?? "");

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Symbol × Model</h1>
        <p className={styles.sub}>How each exit model performs per symbol</p>
      </div>

      {/* Symbol selector */}
      <div className={styles.selector}>
        {symbols.map((s) => {
          const color = SYMBOL_COLORS[s] ?? "var(--text-primary)";
          const isActive = activeSymbol === s;
          return (
            <button
              key={s}
              className={`${styles.symChip} ${isActive ? styles.symActive : ""}`}
              style={isActive ? { borderColor: color, color, background: `${color}18` } : undefined}
              onClick={() => setActiveSymbol(s)}
            >
              {s.replace("USDT", "")}
            </button>
          );
        })}
      </div>

      {/* Active timeframes */}
      {initialData.map((tf) => {
        const block = tf.symbols.find((s) => s.symbol === activeSymbol);
        if (!block) return null;
        return (
          <SectionCard key={tf.timeframe} title={tf.timeframe}>
            <SymbolModelCard data={block} />
          </SectionCard>
        );
      })}

      {/* Coming soon */}
      {COMING_SOON_TFS.map((tf) => (
        <div key={tf} className={styles.comingSoon}>
          <div className={styles.comingSoonOverlay}>Coming Soon</div>
          <SectionCard title={tf}>
            <div className={styles.comingSoonPlaceholder}>
              <span className={styles.comingSoonTf}>{tf}</span>
              <span className={styles.comingSoonSub}>Data collection in progress</span>
            </div>
          </SectionCard>
        </div>
      ))}
    </div>
  );
}