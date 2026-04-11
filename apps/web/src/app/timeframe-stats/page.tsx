// import TimeframeStats from "@/pages/TimeframeStats";
// import { getTimeframeStats } from "@/types/timeframe-stats-api";

// export default async function TimeframeStatsPage() {
//   const data = await getTimeframeStats();
//   return <TimeframeStats initialData={data} />;
// }


import TimeframeStats from "@/pages/TimeframeStats";
import type { TimeframeStatEntry } from "@/types/timeframe-stats";

const MOCK_DATA: TimeframeStatEntry[] = [
  { timeframe: "30m", total: 253, tp1: 189, tp1_pct: 74.70, tp2: 140, tp2_pct: 55.34, tp3: 115, tp3_pct: 45.45, sl: 57, sl_pct: 22.53 },
  { timeframe: "1h",  total: 133, tp1: 94,  tp1_pct: 70.68, tp2: 68,  tp2_pct: 51.13, tp3: 52,  tp3_pct: 39.10, sl: 38, sl_pct: 28.57 },
];

export default function TimeframeStatsPage() {
  return <TimeframeStats initialData={MOCK_DATA} />;
}