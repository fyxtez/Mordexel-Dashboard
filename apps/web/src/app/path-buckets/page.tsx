import PathBuckets from "@/pages/PathBuckets";
import type { PathBucketTimeframe, SymbolPathBucketTimeframe } from "@/types/path-buckets";

function b(sl: number, slP: number, tp1: number, tp1P: number, tp12: number, tp12P: number, tp123: number, tp123P: number, t1sl: number, t1slP: number, t2sl: number, t2slP: number, unr: number, unrP: number) {
  return [
    { label: "SL_before_TP1", count: sl, pct: slP },
    { label: "TP1_only", count: tp1, pct: tp1P },
    { label: "TP1_TP2_only", count: tp12, pct: tp12P },
    { label: "TP1_TP2_TP3", count: tp123, pct: tp123P },
    { label: "TP1_then_SL", count: t1sl, pct: t1slP },
    { label: "TP2_then_SL", count: t2sl, pct: t2slP },
    { label: "Unresolved", count: unr, pct: unrP },
  ];
}

const OVERALL: PathBucketTimeframe[] = [
  { timeframe: "30m", total: 253, buckets: b(56, 22.13, 49, 19.37, 25, 9.88, 115, 45.45, 0, 0, 0, 0, 8, 3.16) },
  { timeframe: "1h", total: 133, buckets: b(37, 27.82, 26, 19.55, 15, 11.28, 52, 39.10, 0, 0, 1, 0.75, 2, 1.50) },
];

const SYMBOL_DATA: SymbolPathBucketTimeframe[] = [
  {
    timeframe: "30m",
    symbols: [
      { symbol: "ADAUSDT", total: 33, buckets: b(5, 15.15, 4, 12.12, 6, 18.18, 18, 54.55, 0, 0, 0, 0, 0, 0) },
      { symbol: "BNBUSDT", total: 32, buckets: b(8, 25.0, 4, 12.5, 4, 12.5, 14, 43.75, 0, 0, 0, 0, 2, 6.25) },
      { symbol: "BTCUSDT", total: 37, buckets: b(12, 32.43, 10, 27.03, 0, 0, 14, 37.84, 0, 0, 0, 0, 1, 2.70) },
      { symbol: "ETHUSDT", total: 38, buckets: b(10, 26.32, 7, 18.42, 4, 10.53, 14, 36.84, 0, 0, 0, 0, 3, 7.89) },
      { symbol: "SOLUSDT", total: 35, buckets: b(5, 14.29, 10, 28.57, 4, 11.43, 15, 42.86, 0, 0, 0, 0, 1, 2.86) },
      { symbol: "TRXUSDT", total: 39, buckets: b(9, 23.08, 5, 12.82, 3, 7.69, 22, 56.41, 0, 0, 0, 0, 0, 0) },
      { symbol: "XRPUSDT", total: 39, buckets: b(7, 17.95, 9, 23.08, 4, 10.26, 18, 46.15, 0, 0, 0, 0, 1, 2.56) },
    ],
  },
  {
    timeframe: "1h",
    symbols: [
      { symbol: "ADAUSDT", total: 24, buckets: b(9, 37.5, 6, 25.0, 2, 8.33, 7, 29.17, 0, 0, 0, 0, 0, 0) },
      { symbol: "BNBUSDT", total: 17, buckets: b(6, 35.29, 1, 5.88, 1, 5.88, 9, 52.94, 0, 0, 0, 0, 0, 0) },
      { symbol: "BTCUSDT", total: 18, buckets: b(4, 22.22, 4, 22.22, 2, 11.11, 7, 38.89, 0, 0, 0, 0, 1, 5.56) },
      { symbol: "ETHUSDT", total: 14, buckets: b(2, 14.29, 4, 28.57, 0, 0, 7, 50.0, 0, 0, 0, 0, 1, 7.14) },
      { symbol: "SOLUSDT", total: 18, buckets: b(4, 22.22, 4, 22.22, 1, 5.56, 9, 50.0, 0, 0, 0, 0, 0, 0) },
      { symbol: "TRXUSDT", total: 24, buckets: b(5, 20.83, 4, 16.67, 7, 29.17, 7, 29.17, 0, 0, 1, 4.17, 0, 0) },
      { symbol: "XRPUSDT", total: 18, buckets: b(7, 38.89, 3, 16.67, 2, 11.11, 6, 33.33, 0, 0, 0, 0, 0, 0) },
    ],
  },
];

export default function PathBucketsPage() {
  return <PathBuckets initialData={OVERALL} symbolData={SYMBOL_DATA} />;
}