import type { TimeframeStatsResponseDto } from "@/types/timeframe-stats";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8080";

export async function getTimeframeStats(): Promise<TimeframeStatsResponseDto> {
  const response = await fetch(`${API_BASE_URL}/api/timeframe-stats`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch timeframe stats: ${response.status}`);
  }
  return response.json();
}