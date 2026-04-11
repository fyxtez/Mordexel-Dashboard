"use client";

import { useState } from "react";
import type { RModel } from "@/types/expectancy-stats";
import type { SymbolTimeframeBlock } from "@/types/symbol-stats";
import type { SignalDistributionRow } from "@/components/SignalDistributionCard";
import ModelSelector from "@/components/ModelSelector";
import VolatilitySummary from "@/components/VolatilitySummary";
import SymbolTable from "@/components/SymbolTable";
import SignalDistributionCard from "@/components/SignalDistributionCard";
import TimeToOutcomeTable from "@/components/TimeToOutcomeTable";
import SectionCard from "@/components/SectionCard";
import styles from "./Symbols.module.css";

interface SymbolsProps {
  data: Record<RModel, Record<string, SymbolTimeframeBlock>>;
}

const ACTIVE_TFS = ["30m", "1h"] as const;
const COMING_SOON_TFS = ["2h", "4h"] as const;

type SymbolsTab = "distribution" | (typeof ACTIVE_TFS)[number];
type TimeframeSubTab = "performance" | "timeToOutcome";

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
  const [activeTab, setActiveTab] = useState<SymbolsTab>("30m");
  const [timeframeSubTab, setTimeframeSubTab] =
    useState<TimeframeSubTab>("performance");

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

      <div className={styles.controls}>
        <ModelSelector active={model} onChange={setModel} />
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${
            activeTab === "distribution" ? styles.activeTab : ""
          }`}
          onClick={() => setActiveTab("distribution")}
        >
          Distribution
        </button>

        {ACTIVE_TFS.map((tf) => (
          <button
            key={tf}
            type="button"
            className={`${styles.tab} ${activeTab === tf ? styles.activeTab : ""}`}
            onClick={() => setActiveTab(tf)}
          >
            {tf}
          </button>
        ))}

        {COMING_SOON_TFS.map((tf) => (
          <button
            key={tf}
            type="button"
            className={`${styles.tab} ${styles.disabledTab}`}
            disabled
          >
            {tf}
          </button>
        ))}
      </div>

      {activeTab === "distribution" && (
        <SectionCard title="Signal Distribution">
          <SignalDistributionCard
            rows={SIGNAL_DISTRIBUTION_ROWS}
            total={SIGNAL_DISTRIBUTION_TOTAL}
          />
        </SectionCard>
      )}

      {ACTIVE_TFS.map((tf) => {
        if (activeTab !== tf) return null;

        const block = blocks[tf];
        if (!block) return null;

        return (
          <SectionCard key={tf} title={tf}>
            <VolatilitySummary data={block.volatility} />

            <div className={styles.subTabs}>
              <button
                type="button"
                className={`${styles.subTab} ${
                  timeframeSubTab === "performance" ? styles.activeSubTab : ""
                }`}
                onClick={() => setTimeframeSubTab("performance")}
              >
                Performance
              </button>

              <button
                type="button"
                className={`${styles.subTab} ${
                  timeframeSubTab === "timeToOutcome" ? styles.activeSubTab : ""
                }`}
                onClick={() => setTimeframeSubTab("timeToOutcome")}
              >
                Time to Outcome
              </button>
            </div>

            {timeframeSubTab === "performance" && (
              <SymbolTable rows={block.symbols} />
            )}

            {timeframeSubTab === "timeToOutcome" && (
              <TimeToOutcomeTable rows={block.timeToOutcome} />
            )}
          </SectionCard>
        );
      })}
    </div>
  );
}