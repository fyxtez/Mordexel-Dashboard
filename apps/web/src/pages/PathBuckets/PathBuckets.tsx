"use client";

import type { PathBucketTimeframe } from "@/types/path-buckets";
import PathBucketCard from "@/components/PathBucketCard";
import styles from "./PathBuckets.module.css";

interface PathBucketsProps {
  initialData: PathBucketTimeframe[];
}

const EMPTY_BUCKETS = [
  { label: "SL_before_TP1", count: 0, pct: 0 },
  { label: "TP1_only", count: 0, pct: 0 },
  { label: "TP1_TP2_only", count: 0, pct: 0 },
  { label: "TP1_TP2_TP3", count: 0, pct: 0 },
  { label: "TP1_then_SL", count: 0, pct: 0 },
  { label: "TP2_then_SL", count: 0, pct: 0 },
  { label: "Unresolved", count: 0, pct: 0 },
];

const COMING_SOON: PathBucketTimeframe[] = [
  { timeframe: "2h", total: 0, buckets: EMPTY_BUCKETS },
  { timeframe: "4h", total: 0, buckets: EMPTY_BUCKETS },
];

export default function PathBuckets({ initialData }: PathBucketsProps) {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Path Buckets</h1>
      </div>

      <div className={styles.grid}>
        {initialData.map((tf) => (
          <PathBucketCard key={tf.timeframe} data={tf} />
        ))}
        {COMING_SOON.map((tf) => (
          <PathBucketCard key={tf.timeframe} data={tf} comingSoon />
        ))}
      </div>
    </div>
  );
}