/**
 * Format a number to fixed decimals, returns "—" for non-numbers.
 */
export function fmt(n: number | undefined | null, decimals = 2): string {
  if (typeof n !== "number" || isNaN(n)) return "—";
  return n.toFixed(decimals);
}

/**
 * Format as percentage string.
 */
export function fmtPct(n: number | undefined | null): string {
  if (typeof n !== "number" || isNaN(n)) return "—";
  return n.toFixed(1) + "%";
}

/**
 * Format R value with suffix.
 */
export function fmtR(n: number | undefined | null, decimals = 3): string {
  if (typeof n !== "number" || isNaN(n)) return "—";
  return n.toFixed(decimals) + "R";
}

/**
 * Returns a CSS color based on win-rate tier.
 */
export function wrColor(wr: number): string {
  if (wr >= 80) return "var(--color-positive)";
  if (wr >= 70) return "#a3e635";
  if (wr >= 60) return "var(--color-warning)";
  return "var(--color-danger)";
}

/**
 * Returns a CSS color based on R value (positive/negative).
 */
export function rColor(r: number): string {
  if (r > 0.5) return "var(--color-positive)";
  if (r > 0) return "#a3e635";
  if (r === 0) return "var(--text-secondary)";
  return "var(--color-danger)";
}

/**
 * Health color thresholds for Avg R values.
 * Green ≥ 0.4 · Yellow 0.2–0.4 · Red < 0.2
 */
export function healthColor(avgR: number): string {
  if (avgR >= 0.4) return "var(--color-positive)";
  if (avgR >= 0.2) return "var(--color-warning)";
  return "var(--color-danger)";
}

/**
 * Trend direction + explicit label.
 * Compares 7d vs ~30d rolling avg R.
 */
export interface TrendResult {
  direction: "up" | "down" | "flat";
  label: string;
}

export function getTrend(short: number, long: number): TrendResult {
  const diff = short - long;
  if (diff > 0.05) return { direction: "up", label: "Improving (7d > 30d)" };
  if (diff < -0.05) return { direction: "down", label: "Weakening (7d < 30d)" };
  return { direction: "flat", label: "Stable" };
}
