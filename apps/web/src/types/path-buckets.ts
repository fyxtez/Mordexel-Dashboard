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

export interface SymbolPathBucket {
  symbol: string;
  total: number;
  buckets: PathBucketEntry[];
}

export interface SymbolPathBucketTimeframe {
  timeframe: string;
  symbols: SymbolPathBucket[];
}

export type PathBucketsResponseDto = PathBucketTimeframe[];