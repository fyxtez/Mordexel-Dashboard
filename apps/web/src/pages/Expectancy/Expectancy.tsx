"use client";

import { useState } from "react";
import type { ExpectancyEntry, RModel } from "@/types/expectancy-stats";
import ModelSelector from "@/components/ModelSelector";
import ExpectancyCard from "@/components/ExpectancyCard";
import styles from "./Expectancy.module.css";

interface ExpectancyProps {
  data: Record<RModel, ExpectancyEntry[]>;
}

const COMING_SOON: ExpectancyEntry[] = [
  { timeframe: "2h", total_trades: 0, resolved_trades: 0, unresolved: 0, unresolved_pct: 0, losing_trades: 0, losing_pct: 0, total_r: 0, expectancy_per_trade: 0, max_win_streak: 0, max_loss_streak: 0, avg_win_streak: 0, avg_loss_streak: 0 },
  { timeframe: "4h", total_trades: 0, resolved_trades: 0, unresolved: 0, unresolved_pct: 0, losing_trades: 0, losing_pct: 0, total_r: 0, expectancy_per_trade: 0, max_win_streak: 0, max_loss_streak: 0, avg_win_streak: 0, avg_loss_streak: 0 },
];

export default function Expectancy({ data }: ExpectancyProps) {
  const [model, setModel] = useState<RModel>("tp2_tp3_split");

  const entries = data[model] ?? [];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Expectancy</h1>
      </div>

      <ModelSelector active={model} onChange={setModel} />

      <div className={styles.list}>
        {entries.map((entry) => (
          <ExpectancyCard key={entry.timeframe} entry={entry} />
        ))}
        {COMING_SOON.map((entry) => (
          <ExpectancyCard key={entry.timeframe} entry={entry} comingSoon />
        ))}
      </div>
    </div>
  );
}