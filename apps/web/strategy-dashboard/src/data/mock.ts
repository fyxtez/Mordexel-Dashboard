import type { ApiResponse } from "@/types";

export const MOCK_DATA: ApiResponse = {
  dataset_info: {
    start_date: "2026-01-21 12:32:18 UTC",
    end_date: "2026-04-01 22:32:12 UTC",
    duration_days: 70,
    total_trades: 403,
  },
  expectancy: {
    "30m": {
      total: 206, resolved: 164, unresolved: 42, unresolved_pct: 20.39,
      losing: 46, losing_pct: 22.33, total_r: 84.25, exp_per_trade: 0.514,
      max_win_streak: 20, max_loss_streak: 7, avg_win_streak: 5.9, avg_loss_streak: 2.42,
      avg_mae: -0.41,
    },
    "1h": {
      total: 111, resolved: 90, unresolved: 21, unresolved_pct: 18.92,
      losing: 31, losing_pct: 27.93, total_r: 33.75, exp_per_trade: 0.375,
      max_win_streak: 11, max_loss_streak: 9, avg_win_streak: 4.21, avg_loss_streak: 2.07,
      avg_mae: -0.53,
    },
  },
  r_volatility: {
    "30m": { resolved_n: 164, mean_r: 0.5137, stddev_r: 0.9811, stability: 0.5236, final_equity: 84.25, peak_equity: 84.25, max_drawdown: 7.0 },
    "1h":  { resolved_n: 90,  mean_r: 0.375,  stddev_r: 1.032,  stability: 0.3634, final_equity: 33.75, peak_equity: 42.75, max_drawdown: 9.0 },
  },
  profit_factor: {
    "30m": { gross_win: 130.25, gross_loss: 46.0, pf: 2.83 },
    "1h":  { gross_win: 64.75,  gross_loss: 31.0, pf: 2.09 },
  },
  cluster_vs_solo: {
    "30m": { cluster_n: 105, cluster_avg_r: 0.629, solo_n: 219, solo_avg_r: 0.291 },
    "1h":  { cluster_n: 52,  cluster_avg_r: 0.644, solo_n: 112, solo_avg_r: 0.453 },
  },
  rolling_window: {
    "30m": [
      { days: 7, trades: 34, avg_r: 0.382, total_r: 13.0, maxDD: 3.0 },
      { days: 14, trades: 53, avg_r: 0.198, total_r: 10.5, maxDD: 6.0 },
      { days: 21, trades: 76, avg_r: 0.368, total_r: 28.0, maxDD: 6.0 },
      { days: 28, trades: 95, avg_r: 0.476, total_r: 45.25, maxDD: 6.0 },
      { days: 35, trades: 129, avg_r: 0.419, total_r: 54.0, maxDD: 7.0 },
      { days: 42, trades: 160, avg_r: 0.441, total_r: 70.5, maxDD: 7.0 },
      { days: 49, trades: 183, avg_r: 0.434, total_r: 79.5, maxDD: 7.0 },
    ],
    "1h": [
      { days: 7, trades: 20, avg_r: -0.037, total_r: -0.75, maxDD: 9.0 },
      { days: 14, trades: 29, avg_r: -0.017, total_r: -0.5, maxDD: 9.0 },
      { days: 21, trades: 40, avg_r: 0.169, total_r: 6.75, maxDD: 9.0 },
      { days: 28, trades: 55, avg_r: 0.309, total_r: 17.0, maxDD: 9.0 },
      { days: 35, trades: 66, avg_r: 0.265, total_r: 17.5, maxDD: 9.0 },
      { days: 42, trades: 87, avg_r: 0.322, total_r: 28.0, maxDD: 9.0 },
      { days: 49, trades: 103, avg_r: 0.33, total_r: 34.0, maxDD: 9.0 },
    ],
  },
};
