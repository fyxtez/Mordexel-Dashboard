export type RModel = "tp1_first" | "ladder_333" | "tp2_first" | "tp2_tp3_split";

export const R_MODEL_LABELS: Record<RModel, string> = {
  tp1_first: "TP1-first",
  ladder_333: "Ladder 33/33/33",
  tp2_first: "TP2-first",
  tp2_tp3_split: "TP2/TP3 Split 50/50",
};

export const ALL_MODELS: RModel[] = ["tp1_first", "ladder_333", "tp2_first", "tp2_tp3_split"];

export interface ExpectancyEntry {
  timeframe: string;
  total_trades: number;
  resolved_trades: number;
  unresolved: number;
  unresolved_pct: number;
  losing_trades: number;
  losing_pct: number;
  total_r: number;
  expectancy_per_trade: number;
  max_win_streak: number;
  max_loss_streak: number;
  avg_win_streak: number;
  avg_loss_streak: number;
}

/** Server returns one entry per timeframe for the requested model */
export type ExpectancyResponseDto = ExpectancyEntry[];