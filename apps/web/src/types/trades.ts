export type TradeSide = "Long" | "Short";
export type TradeOutcome = "TP1" | "TP2" | "TP3" | "SL";

export interface TradeRecord {
  symbol: string;
  timeframe: string;
  entry: string;
  stop_loss: string;
  side: TradeSide;
  opened_at: string | null;
  tp1_at: string | null;
  tp2_at: string | null;
  tp3_at: string | null;
  sl_at: string | null;
  first_outcome: TradeOutcome | null;
  is_closed: boolean;
}

export type TradesResponseDto = TradeRecord[];