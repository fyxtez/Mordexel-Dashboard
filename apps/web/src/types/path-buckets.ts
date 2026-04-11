export interface PathBucketEntry {
  label: string;
  count: number;
  pct: number;
}

export interface PathBucketTimeframe {
  timeframe: string;
  total: number;
  buckets: PathBucketEntry[];
}

export type PathBucketsResponseDto = PathBucketTimeframe[];