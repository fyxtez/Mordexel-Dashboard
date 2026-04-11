import Symbols from "@/pages/Symbols";
import type { RModel } from "@/types/expectancy-stats";
import type { SymbolTimeframeBlock, SymbolRow, SymbolVolatility } from "@/types/symbol-stats";

// ── Helper to build mock rows ────────────────────────────────────────
function row(
  symbol: string, total: number, tp1: number, tp2: number, tp3: number,
  sl: number, wr: number, exp: number, p21: number, p32: number,
  share: number, rShare: number, mu: number, sigma: number
): SymbolRow {
  return {
    symbol, total, tp1_pct: tp1, tp2_pct: tp2, tp3_pct: tp3,
    sl_pct: sl, wr_pct: wr, exp_r: exp, p_tp2_given_tp1: p21,
    p_tp3_given_tp2: p32, trade_share_pct: share, r_share_pct: rShare,
    mu, sigma, mu_sigma: mu / sigma,
  };
}

// ── 30m volatility per model ─────────────────────────────────────────
const VOL_30M: Record<RModel, SymbolVolatility> = {
  tp2_tp3_split: { timeframe: "30m", resolved_n: 196, mean_r: 0.5115, stddev_r: 0.9888, stability: 0.5173, final_equity: 100.25, peak_equity: 102.75, max_drawdown: 7.0, hhi: 0.1436 },
  tp2_first:     { timeframe: "30m", resolved_n: 196, mean_r: 0.4286, stddev_r: 0.9712, stability: 0.4413, final_equity: 84.0,   peak_equity: 86.5,   max_drawdown: 7.0, hhi: 0.1436 },
  tp1_first:     { timeframe: "30m", resolved_n: 245, mean_r: 0.1490, stddev_r: 0.7450, stability: 0.2000, final_equity: 36.5,   peak_equity: 36.5,   max_drawdown: 7.0, hhi: 0.1436 },
  ladder_333:    { timeframe: "30m", resolved_n: 245, mean_r: 0.3245, stddev_r: 0.8800, stability: 0.3688, final_equity: 79.5,   peak_equity: 79.5,   max_drawdown: 7.0, hhi: 0.1436 },
};

// ── 1h volatility per model ──────────────────────────────────────────
const VOL_1H: Record<RModel, SymbolVolatility> = {
  tp2_tp3_split: { timeframe: "1h", resolved_n: 105, mean_r: 0.3429, stddev_r: 1.028, stability: 0.3335, final_equity: 36.0,   peak_equity: 42.75, max_drawdown: 11.0, hhi: 0.1475 },
  tp2_first:     { timeframe: "1h", resolved_n: 105, mean_r: 0.2952, stddev_r: 1.010, stability: 0.2923, final_equity: 31.0,   peak_equity: 37.0,  max_drawdown: 11.0, hhi: 0.1475 },
  tp1_first:     { timeframe: "1h", resolved_n: 132, mean_r: 0.0795, stddev_r: 0.760, stability: 0.1046, final_equity: 10.5,   peak_equity: 18.5,  max_drawdown: 8.0,  hhi: 0.1475 },
  ladder_333:    { timeframe: "1h", resolved_n: 132, mean_r: 0.2298, stddev_r: 0.890, stability: 0.2582, final_equity: 30.334, peak_equity: 38.0,  max_drawdown: 9.0,  hhi: 0.1475 },
};

// ── Symbol rows ──────────────────────────────────────────────────────
const ROWS_30M: SymbolRow[] = [
  row("ADAUSDT", 33, 84.85, 72.73, 54.55, 15.15, 82.76, 0.621, 85.71, 75.00, 13.04, 20.45, 0.7069, 0.8332),
  row("TRXUSDT", 39, 76.92, 64.10, 56.41, 25.64, 73.53, 0.513, 83.33, 88.00, 15.42, 19.95, 0.5882, 0.9756),
  row("SOLUSDT", 35, 82.86, 54.29, 42.86, 14.29, 79.17, 0.450, 65.52, 78.95, 13.83, 15.71, 0.6562, 0.8921),
  row("XRPUSDT", 39, 79.49, 56.41, 46.15, 17.95, 75.86, 0.449, 70.97, 81.82, 15.42, 17.46, 0.6034, 0.9389),
  row("BNBUSDT", 32, 68.75, 56.25, 43.75, 25.00, 69.23, 0.359, 81.82, 77.78, 12.65, 11.47, 0.4423, 0.9959),
  row("ETHUSDT", 38, 65.79, 47.37, 36.84, 26.32, 64.29, 0.250, 72.00, 77.78, 15.02, 9.48, 0.3393, 1.0291),
  row("BTCUSDT", 37, 64.86, 37.84, 37.84, 32.43, 53.85, 0.149, 58.33, 100.0, 14.62, 5.49, 0.2115, 1.1217),
];

const ROWS_1H: SymbolRow[] = [
  row("ETHUSDT", 14, 78.57, 50.00, 50.00, 14.29, 77.78, 0.482, 63.64, 100.0, 10.53, 18.75, 0.7500, 0.9354),
  row("SOLUSDT", 18, 77.78, 55.56, 50.00, 22.22, 71.43, 0.431, 71.43, 90.00, 13.53, 21.53, 0.5536, 1.0008),
  row("BNBUSDT", 17, 64.71, 58.82, 52.94, 35.29, 62.50, 0.338, 90.91, 90.00, 12.78, 15.97, 0.3594, 1.0679),
  row("TRXUSDT", 24, 79.17, 62.50, 29.17, 25.00, 75.00, 0.323, 78.95, 46.67, 18.05, 21.53, 0.3875, 0.8641),
  row("BTCUSDT", 18, 72.22, 50.00, 38.89, 22.22, 69.23, 0.319, 69.23, 77.78, 13.53, 15.97, 0.4423, 0.9959),
  row("XRPUSDT", 18, 61.11, 44.44, 33.33, 38.89, 53.33, 0.083, 72.73, 75.00, 13.53, 4.17, 0.1000, 1.0559),
  row("ADAUSDT", 24, 62.50, 37.50, 29.17, 37.50, 50.00, 0.031, 60.00, 77.78, 18.05, 2.08, 0.0417, 1.0647),
];

// Scale rows roughly for other models (simplified mock)
function scaleRows(base: SymbolRow[], factor: number): SymbolRow[] {
  return base.map((r) => ({
    ...r,
    exp_r: +(r.exp_r * factor).toFixed(3),
    mu: +(r.mu * factor).toFixed(4),
    mu_sigma: +((r.mu * factor) / r.sigma).toFixed(4),
  }));
}

const TIME_TO_OUTCOME_30M = [
  { symbol: "ADAUSDT", tp1_mins: 173, tp2_mins: 517, tp3_mins: 952, sl_mins: 447, sl_tp1_ratio: 2.59 },
  { symbol: "BNBUSDT", tp1_mins: 242, tp2_mins: 541, tp3_mins: 713, sl_mins: 351, sl_tp1_ratio: 1.45 },
  { symbol: "BTCUSDT", tp1_mins: 307, tp2_mins: 643, tp3_mins: 963, sl_mins: 355, sl_tp1_ratio: 1.16 },
  { symbol: "ETHUSDT", tp1_mins: 284, tp2_mins: 511, tp3_mins: 499, sl_mins: 365, sl_tp1_ratio: 1.28 },
  { symbol: "SOLUSDT", tp1_mins: 123, tp2_mins: 405, tp3_mins: 900, sl_mins: 255, sl_tp1_ratio: 2.07 },
  { symbol: "TRXUSDT", tp1_mins: 145, tp2_mins: 359, tp3_mins: 727, sl_mins: 224, sl_tp1_ratio: 1.55 },
  { symbol: "XRPUSDT", tp1_mins: 300, tp2_mins: 535, tp3_mins: 730, sl_mins: 447, sl_tp1_ratio: 1.49 },
];

const TIME_TO_OUTCOME_1H = [
  { symbol: "ADAUSDT", tp1_mins: 558, tp2_mins: 593, tp3_mins: 672, sl_mins: 1439, sl_tp1_ratio: 2.58 },
  { symbol: "BNBUSDT", tp1_mins: 104, tp2_mins: 1149, tp3_mins: 1475, sl_mins: 819, sl_tp1_ratio: 7.90 },
  { symbol: "BTCUSDT", tp1_mins: 99, tp2_mins: 1103, tp3_mins: 1364, sl_mins: 866, sl_tp1_ratio: 8.72 },
  { symbol: "ETHUSDT", tp1_mins: 308, tp2_mins: 1360, tp3_mins: 2900, sl_mins: 758, sl_tp1_ratio: 2.46 },
  { symbol: "SOLUSDT", tp1_mins: 311, tp2_mins: 1321, tp3_mins: 1518, sl_mins: 371, sl_tp1_ratio: 1.19 },
  { symbol: "TRXUSDT", tp1_mins: 238, tp2_mins: 1090, tp3_mins: 1318, sl_mins: 1220, sl_tp1_ratio: 5.12 },
  { symbol: "XRPUSDT", tp1_mins: 151, tp2_mins: 638, tp3_mins: 3217, sl_mins: 618, sl_tp1_ratio: 4.08 },
];

const MOCK: Record<RModel, Record<string, SymbolTimeframeBlock>> = {
  tp2_tp3_split: {
    "30m": {
      volatility: VOL_30M.tp2_tp3_split,
      symbols: ROWS_30M,
      timeToOutcome: TIME_TO_OUTCOME_30M,
    },
    "1h": {
      volatility: VOL_1H.tp2_tp3_split,
      symbols: ROWS_1H,
      timeToOutcome: TIME_TO_OUTCOME_1H,
    },
  },
  tp2_first: {
    "30m": {
      volatility: VOL_30M.tp2_first,
      symbols: scaleRows(ROWS_30M, 0.84),
      timeToOutcome: TIME_TO_OUTCOME_30M,
    },
    "1h": {
      volatility: VOL_1H.tp2_first,
      symbols: scaleRows(ROWS_1H, 0.86),
      timeToOutcome: TIME_TO_OUTCOME_1H,
    },
  },
  tp1_first: {
    "30m": {
      volatility: VOL_30M.tp1_first,
      symbols: scaleRows(ROWS_30M, 0.29),
      timeToOutcome: TIME_TO_OUTCOME_30M,
    },
    "1h": {
      volatility: VOL_1H.tp1_first,
      symbols: scaleRows(ROWS_1H, 0.23),
      timeToOutcome: TIME_TO_OUTCOME_1H,
    },
  },
  ladder_333: {
    "30m": {
      volatility: VOL_30M.ladder_333,
      symbols: scaleRows(ROWS_30M, 0.63),
      timeToOutcome: TIME_TO_OUTCOME_30M,
    },
    "1h": {
      volatility: VOL_1H.ladder_333,
      symbols: scaleRows(ROWS_1H, 0.67),
      timeToOutcome: TIME_TO_OUTCOME_1H,
    },
  },
};

export default function SymbolsPage() {
  return <Symbols data={MOCK} />;
}