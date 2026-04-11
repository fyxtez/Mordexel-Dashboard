import type { TradeRecord } from "@/types/trades";

export type TradeLifecycleStatus = "live" | "tp3" | "sl" | "stale";

const MAX_30M_LIVE_MS = 2 * 24 * 60 * 60 * 1000; // 2 days

export function hasTp1(trade: TradeRecord): boolean {
  return !!trade.tp1_at;
}

export function hasTp2(trade: TradeRecord): boolean {
  return !!trade.tp2_at;
}

export function hasTp3(trade: TradeRecord): boolean {
  return !!trade.tp3_at;
}

export function hasSl(trade: TradeRecord): boolean {
  return !!trade.sl_at;
}

export function isTradeClosed(trade: TradeRecord): boolean {
  return hasTp3(trade) || hasSl(trade);
}

export function isTradeStale(trade: TradeRecord): boolean {
  if (!trade.opened_at) return false;
  if (hasTp3(trade) || hasSl(trade)) return false;
  if (trade.timeframe !== "30m") return false;

  const openedAtMs = new Date(trade.opened_at).getTime();
  if (Number.isNaN(openedAtMs)) return false;

  return Date.now() - openedAtMs > MAX_30M_LIVE_MS;
}

export function isTradeLive(trade: TradeRecord): boolean {
  if (!trade.opened_at) return false;
  if (hasTp3(trade) || hasSl(trade)) return false;
  if (isTradeStale(trade)) return false;

  return true;
}

export function getTradeLifecycleStatus(trade: TradeRecord): TradeLifecycleStatus {
  if (hasSl(trade)) return "sl";
  if (hasTp3(trade)) return "tp3";
  if (!trade.opened_at) return "stale";
  if (isTradeStale(trade)) return "stale";
  return "live";
}