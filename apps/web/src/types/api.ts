// ── Server response shape ────────────────────────────────────────────
// The server returns: { measurement_name: { ...data } }
// Each key below maps to one measurement block.

export interface DatasetInfo {
  start_date: string;
  end_date: string;
  duration_days: number;
  total_trades: number;
}

export interface Expectancy {
  total: number;
  resolved: number;
  unresolved: number;
  unresolved_pct: number;
  losing: number;
  losing_pct: number;
  total_r: number;
  exp_per_trade: number;
  max_win_streak: number;
  max_loss_streak: number;
  avg_win_streak: number;
  avg_loss_streak: number;
  avg_mae: number; // average max adverse excursion in R
}

export interface RVolatility {
  resolved_n: number;
  mean_r: number;
  stddev_r: number;
  stability: number;
  final_equity: number;
  peak_equity: number;
  max_drawdown: number;
}

export interface ProfitFactor {
  gross_win: number;
  gross_loss: number;
  pf: number;
}

export interface ClusterVsSolo {
  cluster_n: number;
  cluster_avg_r: number;
  solo_n: number;
  solo_avg_r: number;
}

export interface RollingWindow {
  days: number;
  trades: number;
  avg_r: number;
  total_r: number;
  maxDD: number;
}

export type Timeframe = "30m" | "1h";

export interface TimeframeMap<T> {
  "30m": T;
  "1h": T;
}

// ── Full API response ────────────────────────────────────────────────
export interface ApiResponse {
  dataset_info: DatasetInfo;
  expectancy: TimeframeMap<Expectancy>;
  r_volatility: TimeframeMap<RVolatility>;
  profit_factor: TimeframeMap<ProfitFactor>;
  cluster_vs_solo: TimeframeMap<ClusterVsSolo>;
  rolling_window: TimeframeMap<RollingWindow[]>;
  // Future sections will be added here as we build more pages
}


import type { OverviewResponseDto } from "@/types/overview";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8080";

export async function getOverview(): Promise<OverviewResponseDto> {
  const response = await fetch(`${API_BASE_URL}/api/overview`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch overview: ${response.status}`);
  }

  return response.json();
}