import type { TradeRecord } from "@/types/trades";

export const MOCK_TRADES: TradeRecord[] = [
  {
    symbol: "BTCUSDT", timeframe: "30m", entry: "72141.99000000", stop_loss: "70962.78000000",
    side: "Long", opened_at: "2026-04-09T16:21:14Z", tp1_at: "2026-04-09T22:22:27Z",
    tp2_at: null, tp3_at: null, sl_at: null, first_outcome: "TP1", is_closed: false,
  },
  {
    symbol: "TRXUSDT", timeframe: "2h", entry: "0.31880000", stop_loss: "0.31610000",
    side: "Long", opened_at: "2026-04-09T16:21:19Z", tp1_at: "2026-04-09T20:02:21Z",
    tp2_at: null, tp3_at: null, sl_at: null, first_outcome: "TP1", is_closed: false,
  },
  {
    symbol: "XRPUSDT", timeframe: "30m", entry: "1.35470000", stop_loss: "1.33320000",
    side: "Long", opened_at: "2026-04-09T17:34:50Z", tp1_at: "2026-04-09T22:34:22Z",
    tp2_at: null, tp3_at: null, sl_at: null, first_outcome: "TP1", is_closed: false,
  },
  {
    symbol: "ADAUSDT", timeframe: "30m", entry: "0.25560000", stop_loss: "0.25030000",
    side: "Long", opened_at: "2026-04-09T17:34:54Z", tp1_at: "2026-04-09T22:18:21Z",
    tp2_at: null, tp3_at: null, sl_at: null, first_outcome: "TP1", is_closed: false,
  },
  {
    symbol: "ETHUSDT", timeframe: "30m", entry: "2222.75000000", stop_loss: "2175.52000000",
    side: "Long", opened_at: "2026-04-09T18:10:37Z", tp1_at: null,
    tp2_at: null, tp3_at: null, sl_at: null, first_outcome: null, is_closed: false,
  },
  {
    symbol: "SOLUSDT", timeframe: "1h", entry: "148.50000000", stop_loss: "145.20000000",
    side: "Long", opened_at: "2026-04-08T09:15:00Z", tp1_at: "2026-04-08T12:30:00Z",
    tp2_at: "2026-04-08T18:45:00Z", tp3_at: "2026-04-09T02:10:00Z", sl_at: null,
    first_outcome: "TP1", is_closed: true,
  },
  {
    symbol: "BNBUSDT", timeframe: "30m", entry: "612.40000000", stop_loss: "601.80000000",
    side: "Long", opened_at: "2026-04-08T11:02:33Z", tp1_at: null,
    tp2_at: null, tp3_at: null, sl_at: "2026-04-08T14:55:12Z",
    first_outcome: "SL", is_closed: true,
  },
  {
    symbol: "BTCUSDT", timeframe: "1h", entry: "71500.00000000", stop_loss: "70200.00000000",
    side: "Long", opened_at: "2026-04-07T22:00:00Z", tp1_at: "2026-04-08T04:12:00Z",
    tp2_at: "2026-04-08T09:33:00Z", tp3_at: null, sl_at: null,
    first_outcome: "TP1", is_closed: false,
  },
  {
    symbol: "TRXUSDT", timeframe: "30m", entry: "0.31200000", stop_loss: "0.30900000",
    side: "Long", opened_at: "2026-04-07T14:30:00Z", tp1_at: "2026-04-07T16:15:00Z",
    tp2_at: "2026-04-07T19:45:00Z", tp3_at: "2026-04-07T23:30:00Z", sl_at: null,
    first_outcome: "TP1", is_closed: true,
  },
  {
    symbol: "ETHUSDT", timeframe: "1h", entry: "2180.00000000", stop_loss: "2140.00000000",
    side: "Long", opened_at: "2026-04-07T08:00:00Z", tp1_at: null,
    tp2_at: null, tp3_at: null, sl_at: "2026-04-07T12:45:00Z",
    first_outcome: "SL", is_closed: true,
  },
  {
    symbol: "XRPUSDT", timeframe: "1h", entry: "1.34000000", stop_loss: "1.32500000",
    side: "Long", opened_at: "2026-04-06T20:00:00Z", tp1_at: "2026-04-07T01:20:00Z",
    tp2_at: "2026-04-07T06:10:00Z", tp3_at: "2026-04-07T14:00:00Z", sl_at: null,
    first_outcome: "TP1", is_closed: true,
  },
  {
    symbol: "ADAUSDT", timeframe: "30m", entry: "0.24800000", stop_loss: "0.24300000",
    side: "Long", opened_at: "2026-04-06T15:12:00Z", tp1_at: "2026-04-06T17:30:00Z",
    tp2_at: null, tp3_at: null, sl_at: null,
    first_outcome: "TP1", is_closed: false,
  },
  {
    symbol: "SOLUSDT", timeframe: "30m", entry: "145.00000000", stop_loss: "142.50000000",
    side: "Short", opened_at: "2026-04-05T10:00:00Z", tp1_at: null,
    tp2_at: null, tp3_at: null, sl_at: "2026-04-05T13:22:00Z",
    first_outcome: "SL", is_closed: true,
  },
  {
    symbol: "BNBUSDT", timeframe: "1h", entry: "605.00000000", stop_loss: "595.00000000",
    side: "Long", opened_at: "2026-04-05T06:00:00Z", tp1_at: "2026-04-05T11:00:00Z",
    tp2_at: "2026-04-05T17:30:00Z", tp3_at: null, sl_at: null,
    first_outcome: "TP1", is_closed: false,
  },
];