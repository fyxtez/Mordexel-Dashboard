export interface TimeframeStatEntry {
  timeframe: string;
  total: number;
  tp1: number;
  tp1_pct: number;
  tp2: number;
  tp2_pct: number;
  tp3: number;
  tp3_pct: number;
  sl: number;
  sl_pct: number;
}

export type TimeframeStatsResponseDto = TimeframeStatEntry[];