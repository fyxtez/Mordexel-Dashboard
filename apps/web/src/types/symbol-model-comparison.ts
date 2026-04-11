import type { RModel } from "@/types/expectancy-stats";

export interface SymbolModelRow {
  model: RModel;
  model_label: string;
  total: number;
  resolved: number;
  unresolved: number;
  wins: number;
  losses: number;
  wr_pct: number;
  total_r: number;
  avg_r_resolved: number;
  avg_r_all: number;
}

export interface SymbolModelBlock {
  symbol: string;
  rows: SymbolModelRow[];
}

export interface SymbolModelTimeframe {
  timeframe: string;
  symbols: SymbolModelBlock[];
}

export type SymbolModelComparisonResponseDto = SymbolModelTimeframe[];