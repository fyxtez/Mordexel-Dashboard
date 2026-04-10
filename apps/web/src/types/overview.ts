export type Timeframe = "30m" | "1h";

export interface OverviewResponseDto {
  meta: {
    timeframe: string;
    model: string;
    tradeCount: number;
    resolvedTrades: number;
    unresolvedTrades: number;
    startDate: string;
    endDate: string;
    durationDays: number;
  };
  performance: {
    totalR: number;
    expectancyR: number;
    winRatePct: number;
    profitFactor: number;
  };
  risk: {
    maxDrawdownR: number;
    maxLossStreak: number;
    stability: number;
    avgWinR: number;
    avgMaeR: number;
    winLossRatio: number;
    maxWinStreak: number;
    unresolvedPct: number;
  };
  health: {
    avgR7d: number;
    avgR14d: number;
    avgR30d: number;
    status: string;
    statusReason: string;
  };
  insight: {
    kind: string;
    title: string;
    clusterAvgR: number;
    soloAvgR: number;
    edgePct: number;
  };
}