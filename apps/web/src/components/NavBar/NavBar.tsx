"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./NavBar.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Overview", desc: "High-level system health — is this strategy profitable and stable right now?" },
  { href: "/trades", label: "All Trades", desc: "Every trade in the system — filter by symbol, timeframe, or status" },
  { href: "/timeframe-stats", label: "TF Stats", desc: "TP1/TP2/TP3/SL hit rates broken down by timeframe" },
  { href: "/expectancy", label: "Expectancy", desc: "R expectancy, streaks, and risk metrics per exit model" },
  { href: "/symbols", label: "Symbols", desc: "Which coins carry the edge — per-symbol profitability and volatility" },
  { href: "/path-buckets", label: "Path Buckets", desc: "How trades resolve — full TP3, partial exits, or stopped out" },
  { href: "/model-equity", label: "Model Equity", desc: "Final vs peak equity and max drawdown across all exit models" },
  { href: "/symbol-models", label: "Symbol × Model", desc: "How each exit model performs per symbol — compare TP1-first vs Ladder vs TP2 vs Split" },

];

export default function NavBar() {
  const pathname = usePathname() ?? "";
  const [tooltip, setTooltip] = useState<string | null>(null);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.link} ${active ? styles.active : ""}`}
              onMouseEnter={() => setTooltip(item.desc)}
              onMouseLeave={() => setTooltip(null)}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className={`${styles.tipBar} ${tooltip ? styles.tipVisible : ""}`}>
        {tooltip}
      </div>
    </nav>
  );
}