"use client";

import type { ModelEquityTimeframe } from "@/types/model-equity";
import ModelEquityCard from "@/components/ModelEquityCard";
import styles from "./ModelEquity.module.css";

interface ModelEquityProps {
  initialData: ModelEquityTimeframe[];
}

const EMPTY_ROWS = [
  { model: "tp1_first" as const, model_label: "TP1-first", final_equity: 0, peak_equity: 0, max_drawdown: 0 },
  { model: "ladder_333" as const, model_label: "Ladder 33/33/33", final_equity: 0, peak_equity: 0, max_drawdown: 0 },
  { model: "tp2_first" as const, model_label: "TP2-first", final_equity: 0, peak_equity: 0, max_drawdown: 0 },
  { model: "tp2_tp3_split" as const, model_label: "TP2/TP3 Split", final_equity: 0, peak_equity: 0, max_drawdown: 0 },
];

const COMING_SOON: ModelEquityTimeframe[] = [
  { timeframe: "2h", rows: EMPTY_ROWS },
  { timeframe: "4h", rows: EMPTY_ROWS },
];

export default function ModelEquity({ initialData }: ModelEquityProps) {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Model Equity</h1>
      </div>

      <div className={styles.list}>
        {initialData.map((tf) => (
          <ModelEquityCard key={tf.timeframe} data={tf} />
        ))}
        {COMING_SOON.map((tf) => (
          <ModelEquityCard key={tf.timeframe} data={tf} comingSoon />
        ))}
      </div>
    </div>
  );
}