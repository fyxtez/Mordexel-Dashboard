"use client";

import { useState } from "react";
import type { RModel } from "@/types/expectancy-stats";
import type { SymbolTimeframeBlock } from "@/types/symbol-stats";
import type { SignalDistributionRow } from "@/components/SignalDistributionCard";
import ModelSelector from "@/components/ModelSelector";
import VolatilitySummary from "@/components/VolatilitySummary";
import SymbolTable from "@/components/SymbolTable";
import SignalDistributionCard from "@/components/SignalDistributionCard";
import SectionCard from "@/components/SectionCard";
import styles from "./Symbols.module.css";

interface SymbolsProps {
  data: Record<RModel, Record<string, SymbolTimeframeBlock>>;
}

const ACTIVE_TFS = ["30m", "1h"];
const COMING_SOON_TFS = ["2h", "4h"];

const SIGNAL_DISTRIBUTION_ROWS: SignalDistributionRow[] = [
  { symbol: "TRXUSDT", count: 78, pct: 16.18 },
  { symbol: "ADAUSDT", count: 72, pct: 14.94 },
  { symbol: "XRPUSDT", count: 69, pct: 14.32 },
  { symbol: "SOLUSDT", count: 68, pct: 14.11 },
  { symbol: "BTCUSDT", count: 66, pct: 13.69 },
  { symbol: "ETHUSDT", count: 66, pct: 13.69 },
  { symbol: "BNBUSDT", count: 63, pct: 13.07 },
];

const SIGNAL_DISTRIBUTION_TOTAL = 482;

export default function Symbols({ data }: SymbolsProps) {
  const [model, setModel] = useState<RModel>("tp2_tp3_split");

  const blocks = data[model] ?? {};

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.titleBlock}>
          <h1 className={styles.title}>Symbols</h1>
          <p className={styles.sub}>
            Coverage, distribution, and per-timeframe symbol stats
          </p>
        </div>

        <div className={styles.badge}>
          {SIGNAL_DISTRIBUTION_TOTAL} total signals
        </div>
      </div>

      <SectionCard title="Signal Distribution">
        <SignalDistributionCard
          rows={SIGNAL_DISTRIBUTION_ROWS}
          total={SIGNAL_DISTRIBUTION_TOTAL}
        />
      </SectionCard>

      <div className={styles.controls}>
        <ModelSelector active={model} onChange={setModel} />
      </div>

      {ACTIVE_TFS.map((tf) => {
        const block = blocks[tf];
        if (!block) return null;

        return (
          <SectionCard key={tf} title={tf}>
            <VolatilitySummary data={block.volatility} />
            <SymbolTable rows={block.symbols} />
          </SectionCard>
        );
      })}

      {COMING_SOON_TFS.map((tf) => (
        <div key={tf} className={styles.comingSoon}>
          <div className={styles.comingSoonOverlay}>Coming Soon</div>

          <SectionCard title={tf}>
            <div className={styles.comingSoonPlaceholder}>
              <span className={styles.comingSoonTf}>{tf}</span>
              <span className={styles.comingSoonSub}>
                Data collection in progress
              </span>
            </div>
          </SectionCard>
        </div>
      ))}
    </div>
  );
}