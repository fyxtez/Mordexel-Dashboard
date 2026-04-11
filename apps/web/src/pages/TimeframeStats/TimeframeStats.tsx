"use client";

import type { TimeframeStatEntry } from "@/types/timeframe-stats";
import TimeframeStatCard from "@/components/TimeframeStatCard";
import styles from "./TimeframeStats.module.css";

interface TimeframeStatsProps {
  initialData: TimeframeStatEntry[];
}

const COMING_SOON_TFS: TimeframeStatEntry[] = [
  { timeframe: "2h", total: 0, tp1: 0, tp1_pct: 0, tp2: 0, tp2_pct: 0, tp3: 0, tp3_pct: 0, sl: 0, sl_pct: 0 },
  { timeframe: "4h", total: 0, tp1: 0, tp1_pct: 0, tp2: 0, tp2_pct: 0, tp3: 0, tp3_pct: 0, sl: 0, sl_pct: 0 },
];

function buildRows(entry: TimeframeStatEntry) {
  return [
    { label: "TP1", count: entry.tp1, pct: entry.tp1_pct, color: "#a3e635" },
    { label: "TP2", count: entry.tp2, pct: entry.tp2_pct, color: "#22c55e" },
    { label: "TP3", count: entry.tp3, pct: entry.tp3_pct, color: "#4ade80" },
    { label: "SL",  count: entry.sl,  pct: entry.sl_pct,  color: "#ef4444" },
  ];
}

export default function TimeframeStats({ initialData }: TimeframeStatsProps) {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Timeframe Statistics</h1>
        <span className={styles.badge}>{initialData.length} active</span>
      </div>

      <div className={styles.grid}>
        {initialData.map((entry) => (
          <TimeframeStatCard
            key={entry.timeframe}
            timeframe={entry.timeframe}
            total={entry.total}
            rows={buildRows(entry)}
          />
        ))}
        {COMING_SOON_TFS.map((entry) => (
          <TimeframeStatCard
            key={entry.timeframe}
            timeframe={entry.timeframe}
            total={0}
            rows={buildRows(entry)}
            comingSoon
          />
        ))}
      </div>
    </div>
  );
}