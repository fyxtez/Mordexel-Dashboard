import ModelEquity from "@/pages/ModelEquity";
import type { ModelEquityTimeframe } from "@/types/model-equity";

const MOCK: ModelEquityTimeframe[] = [
  {
    timeframe: "30m",
    rows: [
      { model: "tp1_first",     model_label: "TP1-first",       final_equity: 38.5,    peak_equity: 39.5,    max_drawdown: 7.0 },
      { model: "ladder_333",    model_label: "Ladder 33/33/33", final_equity: 79.668,  peak_equity: 81.668,  max_drawdown: 7.0 },
      { model: "tp2_first",     model_label: "TP2-first",       final_equity: 84.0,    peak_equity: 86.0,    max_drawdown: 7.0 },
      { model: "tp2_tp3_split", model_label: "TP2/TP3 Split",   final_equity: 100.25,  peak_equity: 102.75,  max_drawdown: 7.0 },
    ],
  },
  {
    timeframe: "1h",
    rows: [
      { model: "tp1_first",     model_label: "TP1-first",       final_equity: 10.0,    peak_equity: 16.5,    max_drawdown: 9.5 },
      { model: "ladder_333",    model_label: "Ladder 33/33/33", final_equity: 27.334,  peak_equity: 34.001,  max_drawdown: 10.5 },
      { model: "tp2_first",     model_label: "TP2-first",       final_equity: 31.0,    peak_equity: 37.0,    max_drawdown: 11.0 },
      { model: "tp2_tp3_split", model_label: "TP2/TP3 Split",   final_equity: 36.0,    peak_equity: 42.75,   max_drawdown: 11.0 },
    ],
  },
];

export default function ModelEquityPage() {
  return <ModelEquity initialData={MOCK} />;
}