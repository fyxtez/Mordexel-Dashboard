import type { TradesResponseDto } from "@/types/trades";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8080";

  // TODO: This dont go here.
export async function getTrades(): Promise<TradesResponseDto> {
  const response = await fetch(`${API_BASE_URL}/api/trades`, {
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch trades: ${response.status}`);
  }

  return response.json();
}