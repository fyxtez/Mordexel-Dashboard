"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./NavBar.module.css";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/trades", label: "All Trades" },
  { href: "/timeframe-stats", label: "Timeframe Stats" },
  { href: "/expectancy", label: "Expectancy" },
  { href: "/symbols", label: "Symbols" },
  { href: "/path-buckets", label: "Path Buckets" },
];

export default function NavBar() {
  const pathname = usePathname() ?? "";

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.link} ${active ? styles.active : ""}`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}