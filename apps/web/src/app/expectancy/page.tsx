import Expectancy from "@/pages/Expectancy";
import type { ExpectancyEntry, RModel } from "@/types/expectancy-stats";

const MOCK_30M_BASE = {
  timeframe: "30m",
  total_trades: 253,
  unresolved: 57,
  unresolved_pct: 22.53,
};

const MOCK_1H_BASE = {
  timeframe: "1h",
  total_trades: 133,
  unresolved: 28,
  unresolved_pct: 21.05,
};

const MOCK: Record<RModel, ExpectancyEntry[]> = {
  tp2_tp3_split: [
    {
      ...MOCK_30M_BASE,
      resolved_trades: 196,
      losing_trades: 56,
      losing_pct: 22.13,
      total_r: 100.25,
      expectancy_per_trade: 0.511,
      max_win_streak: 20,
      max_loss_streak: 7,
      avg_win_streak: 5.38,
      avg_loss_streak: 2.24,
    },
    {
      ...MOCK_1H_BASE,
      resolved_trades: 105,
      losing_trades: 37,
      losing_pct: 27.82,
      total_r: 36.0,
      expectancy_per_trade: 0.343,
      max_win_streak: 11,
      max_loss_streak: 11,
      avg_win_streak: 4.25,
      avg_loss_streak: 2.31,
    },
  ],
  tp1_first: [
    {
      ...MOCK_30M_BASE,
      resolved_trades: 245,
      losing_trades: 56,
      losing_pct: 22.86,
      total_r: 36.5,
      expectancy_per_trade: 0.149,
      max_win_streak: 20,
      max_loss_streak: 7,
      avg_win_streak: 5.38,
      avg_loss_streak: 2.24,
    },
    {
      ...MOCK_1H_BASE,
      resolved_trades: 132,
      losing_trades: 37,
      losing_pct: 28.03,
      total_r: 10.5,
      expectancy_per_trade: 0.08,
      max_win_streak: 11,
      max_loss_streak: 11,
      avg_win_streak: 4.25,
      avg_loss_streak: 2.31,
    },
  ],
  tp2_first: [
    {
      ...MOCK_30M_BASE,
      resolved_trades: 196,
      losing_trades: 56,
      losing_pct: 22.13,
      total_r: 84.0,
      expectancy_per_trade: 0.429,
      max_win_streak: 20,
      max_loss_streak: 7,
      avg_win_streak: 5.38,
      avg_loss_streak: 2.24,
    },
    {
      ...MOCK_1H_BASE,
      resolved_trades: 105,
      losing_trades: 37,
      losing_pct: 27.82,
      total_r: 31.0,
      expectancy_per_trade: 0.295,
      max_win_streak: 11,
      max_loss_streak: 11,
      avg_win_streak: 4.25,
      avg_loss_streak: 2.31,
    },
  ],
  ladder_333: [
    {
      ...MOCK_30M_BASE,
      resolved_trades: 245,
      losing_trades: 56,
      losing_pct: 22.86,
      total_r: 79.5,
      expectancy_per_trade: 0.324,
      max_win_streak: 20,
      max_loss_streak: 7,
      avg_win_streak: 5.38,
      avg_loss_streak: 2.24,
    },
    {
      ...MOCK_1H_BASE,
      resolved_trades: 132,
      losing_trades: 37,
      losing_pct: 28.03,
      total_r: 30.334,
      expectancy_per_trade: 0.23,
      max_win_streak: 11,
      max_loss_streak: 11,
      avg_win_streak: 4.25,
      avg_loss_streak: 2.31,
    },
  ],
};

export default function ExpectancyPage() {
  return <Expectancy data={MOCK} />;
}