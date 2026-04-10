"use client";

import { useState } from "react";
import type { OverviewResponseDto, Timeframe } from "@/types/overview";
import { fmt, fmtPct, fmtR, healthColor } from "@/data/format";
import StatCard from "@/components/StatCard";
import SectionCard from "@/components/SectionCard";
import TrendIndicator from "@/components/TrendIndicator";
import InsightCard from "@/components/InsightCard";
import TimeframePill from "@/components/TimeframePill";
import styles from "./Overview.module.css";

interface OverviewProps {
  initialData: OverviewResponseDto;
}

function mapStatusToDirection(
  status: string
): "up" | "down" | "flat" {
  if (status === "improving") return "up";
  if (status === "weakening") return "down";
  return "flat";
}

export default function Overview({ initialData }: OverviewProps) {
  const [tf, setTf] = useState<Timeframe>("30m");

  // for now, backend only returns one payload
  // timeframe toggle is UI-only until backend query params are added
  const d = initialData;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Overview</h1>
            <span className={styles.badge}>
              {d.meta.resolvedTrades} trades · Medium
            </span>
          </div>
          <p className={styles.meta}>
            {d.meta.startDate} → {d.meta.endDate} · {d.meta.durationDays}d
          </p>
        </div>
        <TimeframePill active={tf} onChange={setTf} />
      </div>

      <SectionCard title="Performance">
        <div className={styles.grid4}>
          <StatCard
            label="Total R"
            value={fmtR(d.performance.totalR, 2)}
            accent="var(--color-positive)"
          />
          <StatCard
            label="Expectancy"
            value={fmtR(d.performance.expectancyR, 3)}
            accent="var(--color-info)"
            sub="per trade"
          />
          <StatCard
            label="Win Rate"
            value={fmtPct(d.performance.winRatePct)}
            accent="var(--color-positive)"
          />
          <StatCard
            label="Profit Factor"
            value={fmt(d.performance.profitFactor, 2)}
            accent="var(--color-accent)"
          />
        </div>
      </SectionCard>

      <SectionCard title="Risk">
        <div className={styles.grid3}>
          <StatCard
            label="Max Drawdown"
            value={fmtR(d.risk.maxDrawdownR, 1)}
            accent="var(--color-danger)"
          />
          <StatCard
            label="Max Loss Streak"
            value={String(d.risk.maxLossStreak)}
            accent="var(--color-danger)"
          />
          <StatCard
            label="Stability (μ/σ)"
            value={fmt(d.risk.stability, 3)}
            accent="var(--color-warning)"
          />
          <StatCard
            label="Avg Win"
            value={fmtR(d.risk.avgWinR, 3)}
            accent="var(--color-positive)"
          />
          <StatCard
            label="Avg MAE"
            value={fmtR(d.risk.avgMaeR, 3)}
            accent="var(--color-danger)"
            sub="max adverse excursion"
          />
          <StatCard
            label="Win / Loss"
            value={fmt(d.risk.winLossRatio, 2)}
            accent="var(--color-warning)"
            sub="Low RR · High WR system"
          />
        </div>

        <div className={styles.gridMeta}>
          <span>
            Max Win Streak: <strong>{d.risk.maxWinStreak}</strong>
          </span>
          <span>
            Unresolved: <strong>{fmtPct(d.risk.unresolvedPct)}</strong>
          </span>
        </div>
      </SectionCard>

      <SectionCard title="System Health">
        <div className={styles.healthRow}>
          <div className={styles.healthMetrics}>
            <div className={styles.healthItem}>
              <span className={styles.healthLabel}>7d</span>
              <span
                className={styles.healthValue}
                style={{ color: healthColor(d.health.avgR7d) }}
              >
                {fmtR(d.health.avgR7d, 3)}
              </span>
            </div>

            <div className={styles.healthDivider} />

            <div className={styles.healthItem}>
              <span className={styles.healthLabel}>14d</span>
              <span
                className={styles.healthValue}
                style={{ color: healthColor(d.health.avgR14d) }}
              >
                {fmtR(d.health.avgR14d, 3)}
              </span>
            </div>

            <div className={styles.healthDivider} />

            <div className={styles.healthItem}>
              <span className={styles.healthLabel}>~30d</span>
              <span
                className={styles.healthValue}
                style={{ color: healthColor(d.health.avgR30d) }}
              >
                {fmtR(d.health.avgR30d, 3)}
              </span>
            </div>

            <div className={styles.healthDivider} />

            <TrendIndicator
              direction={mapStatusToDirection(d.health.status)}
              label={d.health.statusReason}
            />
          </div>
        </div>
      </SectionCard>

      <InsightCard
        title={d.insight.title}
        stats={[
          {
            label: "Cluster",
            value: fmtR(d.insight.clusterAvgR, 3),
            accent: "var(--color-positive)",
          },
          {
            label: "Solo",
            value: fmtR(d.insight.soloAvgR, 3),
            accent: "var(--color-warning)",
          },
          {
            label: "Edge",
            value: `+${fmt(d.insight.edgePct, 0)}%`,
            accent: "var(--color-accent)",
          },
        ]}
      />
    </div>
  );
}