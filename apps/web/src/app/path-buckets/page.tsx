import PathBuckets from "@/pages/PathBuckets";
import type { PathBucketTimeframe } from "@/types/path-buckets";

const MOCK: PathBucketTimeframe[] = [
  {
    timeframe: "30m",
    total: 253,
    buckets: [
      { label: "SL_before_TP1", count: 56, pct: 22.13 },
      { label: "TP1_only", count: 49, pct: 19.37 },
      { label: "TP1_TP2_only", count: 25, pct: 9.88 },
      { label: "TP1_TP2_TP3", count: 115, pct: 45.45 },
      { label: "TP1_then_SL", count: 0, pct: 0.0 },
      { label: "TP2_then_SL", count: 0, pct: 0.0 },
      { label: "Unresolved", count: 8, pct: 3.16 },
    ],
  },
  {
    timeframe: "1h",
    total: 133,
    buckets: [
      { label: "SL_before_TP1", count: 37, pct: 27.82 },
      { label: "TP1_only", count: 26, pct: 19.55 },
      { label: "TP1_TP2_only", count: 15, pct: 11.28 },
      { label: "TP1_TP2_TP3", count: 52, pct: 39.10 },
      { label: "TP1_then_SL", count: 0, pct: 0.0 },
      { label: "TP2_then_SL", count: 1, pct: 0.75 },
      { label: "Unresolved", count: 2, pct: 1.50 },
    ],
  },
];

export default function PathBucketsPage() {
  return <PathBuckets initialData={MOCK} />;
}