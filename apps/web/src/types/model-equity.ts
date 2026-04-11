import type { RModel } from "@/types/expectancy-stats";

export interface ModelEquityRow {
  model: RModel;
  model_label: string;
  final_equity: number;
  peak_equity: number;
  max_drawdown: number;
}

export interface ModelEquityTimeframe {
  timeframe: string;
  rows: ModelEquityRow[];
}

export type ModelEquityResponseDto = ModelEquityTimeframe[];