"use client";

import { useState, useMemo } from "react";
import type { Timeframe } from "@/types";
import { MOCK_DATA } from "@/data/mock";
import { fmt, fmtPct, fmtR, rColor, healthColor, getTrend } from "@/data/format";
import StatCard from "@/components/StatCard";
import SectionCard from "@/components/SectionCard";
import TrendIndicator from "@/components/TrendIndicator";
import InsightCard from "@/components/InsightCard";
import TimeframePill from "@/components/TimeframePill";
import styles from "./Overview.module.css";

export default function Overview() {
  const [tf, setTf] = useState<Timeframe>("30m");

  const d = MOCK_DATA;
  const exp = d.expectancy[tf];
  const vol = d.r_volatility[tf];
  const pf = d.profit_factor[tf];
  const cs = d.cluster_vs_solo[tf];
  const rolling = d.rolling_window[tf];

  // ── Derived ────────────────────────────────────────────────────────
  const wins = exp.resolved - exp.losing;
  const winRate = exp.resolved > 0 ? (wins / exp.resolved) * 100 : 0;
  const avgWin = wins > 0 ? pf.gross_win / wins : 0;

  // FIX 2: Win/Loss ratio — Avg Loss is always 1R by SL def, so use avgWin directly
  const winLossRatio = avgWin; // since avgLoss = 1R

  // FIX 3: Win/Loss context label
  const wlContext = winLossRatio < 1.5 ? "Low RR · High WR system" : "Balanced RR";

  // FIX 4: Confidence from sample size
  const confidence =
    exp.resolved >= 200 ? "High" : exp.resolved >= 100 ? "Medium" : "Low";

  // FIX 1 + 5: Health from rolling
  const r7 = rolling.find((r) => r.days === 7)?.avg_r ?? 0;
  const r14 = rolling.find((r) => r.days === 14)?.avg_r ?? 0;
  const r30 = rolling.find((r) => r.days === 28)?.avg_r ?? 0; // closest to 30d
  const trend = getTrend(r7, r30);

  // FIX 6: Concrete insight
  const edgePct =
    cs.solo_avg_r > 0
      ? Math.round(((cs.cluster_avg_r - cs.solo_avg_r) / cs.solo_avg_r) * 100)
      : 0;

  return (
    <div className={styles.page}>
      {/* ── Header ─────────────────────────────────────────────────── */}
      <div className={styles.header}>
        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>Overview</h1>
            {/* FIX 4: Sample badge */}
            <span className={styles.badge}>
              {exp.resolved} trades · {confidence}
            </span>
          </div>
          <p className={styles.meta}>
            {d.dataset_info.start_date.slice(0, 10)} →{" "}
            {d.dataset_info.end_date.slice(0, 10)} ·{" "}
            {d.dataset_info.duration_days}d
          </p>
        </div>
        <TimeframePill active={tf} onChange={setTf} />
      </div>

      {/* ── SECTION 1: Performance ─────────────────────────────────── */}
      <SectionCard title="Performance">
        <div className={styles.grid4}>
          <StatCard
            label="Total R"
            value={fmtR(exp.total_r, 2)}
            accent="var(--color-positive)"
          />
          <StatCard
            label="Expectancy"
            value={fmtR(exp.exp_per_trade)}
            accent="var(--color-info)"
            sub="per trade"
          />
          <StatCard
            label="Win Rate"
            value={fmtPct(winRate)}
            accent="var(--color-positive)"
          />
          <StatCard
            label="Profit Factor"
            value={fmt(pf.pf, 2)}
            accent="var(--color-accent)"
          />
        </div>
      </SectionCard>

      {/* ── SECTION 2: Risk ────────────────────────────────────────── */}
      <SectionCard title="Risk">
        <div className={styles.grid3}>
          <StatCard
            label="Max Drawdown"
            value={fmtR(vol.max_drawdown, 1)}
            accent="var(--color-danger)"
          />
          <StatCard
            label="Max Loss Streak"
            value={String(exp.max_loss_streak)}
            accent="var(--color-danger)"
          />
          <StatCard
            label="Stability (μ/σ)"
            value={fmt(vol.stability, 3)}
            accent="var(--color-warning)"
          />
          <StatCard
            label="Avg Win"
            value={fmtR(avgWin)}
            accent="var(--color-positive)"
          />
          {/* FIX 2: Avg MAE replaces Avg Loss */}
          <StatCard
            label="Avg MAE"
            value={fmtR(exp.avg_mae)}
            accent="var(--color-danger)"
            sub="max adverse excursion"
          />
          {/* FIX 3: Win/Loss with context */}
          <StatCard
            label="Win / Loss"
            value={fmt(winLossRatio, 2)}
            accent={winLossRatio >= 1.5 ? "var(--color-positive)" : "var(--color-warning)"}
            sub={wlContext}
          />
        </div>
        {/* FIX 7: Max Win Streak + key meta */}
        <div className={styles.gridMeta}>
          <span>Max Win Streak: <strong>{exp.max_win_streak}</strong></span>
          <span>Unresolved: <strong>{fmtPct(exp.unresolved_pct)}</strong></span>
        </div>
      </SectionCard>

      {/* ── SECTION 3: Health ──────────────────────────────────────── */}
      <SectionCard title="System Health">
        <div className={styles.healthRow}>
          <div className={styles.healthMetrics}>
            {/* FIX 5: Color thresholds */}
            <div className={styles.healthItem}>
              <span className={styles.healthLabel}>7d</span>
              <span className={styles.healthValue} style={{ color: healthColor(r7) }}>
                {fmtR(r7)}
              </span>
            </div>
            <div className={styles.healthDivider} />
            <div className={styles.healthItem}>
              <span className={styles.healthLabel}>14d</span>
              <span className={styles.healthValue} style={{ color: healthColor(r14) }}>
                {fmtR(r14)}
              </span>
            </div>
            <div className={styles.healthDivider} />
            <div className={styles.healthItem}>
              <span className={styles.healthLabel}>~30d</span>
              <span className={styles.healthValue} style={{ color: healthColor(r30) }}>
                {fmtR(r30)}
              </span>
            </div>
            <div className={styles.healthDivider} />
            {/* FIX 1: Explicit trend label */}
            <TrendIndicator direction={trend.direction} label={trend.label} />
          </div>
        </div>
      </SectionCard>

      {/* ── SECTION 4: Insight ─────────────────────────────────────── */}
      {/* FIX 6: Concrete alpha with numbers */}
      <InsightCard
        title="Cluster trades outperform solo"
        stats={[
          { label: "Cluster", value: fmtR(cs.cluster_avg_r), accent: "var(--color-positive)" },
          { label: "Solo", value: fmtR(cs.solo_avg_r), accent: "var(--color-warning)" },
          { label: "Edge", value: `+${edgePct}%`, accent: "var(--color-accent)" },
        ]}
      />
    </div>
  );
}
