import type { RModel } from "@/types/expectancy-stats";

export interface SymbolVolatility {
  timeframe: string;
  resolved_n: number;
  mean_r: number;
  stddev_r: number;
  stability: number;
  final_equity: number;
  peak_equity: number;
  max_drawdown: number;
  hhi: number;
}

export interface SymbolRow {
  symbol: string;
  total: number;
  tp1_pct: number;
  tp2_pct: number;
  tp3_pct: number;
  sl_pct: number;
  wr_pct: number;
  exp_r: number;
  p_tp2_given_tp1: number;
  p_tp3_given_tp2: number;
  trade_share_pct: number;
  r_share_pct: number;
  mu: number;
  sigma: number;
  mu_sigma: number;
}

export interface TimeToOutcomeRow {
  symbol: string;
  tp1_mins: number | null;
  tp2_mins: number | null;
  tp3_mins: number | null;
  sl_mins: number | null;
  sl_tp1_ratio: number | null;
}

export interface SymbolTimeframeBlock {
  volatility: SymbolVolatility;
  symbols: SymbolRow[];
  timeToOutcome: TimeToOutcomeRow[];
}

/** Server returns this keyed by model, then by timeframe */
export type SymbolStatsResponseDto = Record<RModel, Record<string, SymbolTimeframeBlock>>;