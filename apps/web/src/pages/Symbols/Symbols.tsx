"use client";

import { useState } from "react";
import type { RModel } from "@/types/expectancy-stats";
import type { SymbolTimeframeBlock } from "@/types/symbol-stats";
import ModelSelector from "@/components/ModelSelector";
import VolatilitySummary from "@/components/VolatilitySummary";
import SymbolTable from "@/components/SymbolTable";
import SectionCard from "@/components/SectionCard";
import styles from "./Symbols.module.css";

interface SymbolsProps {
  data: Record<RModel, Record<string, SymbolTimeframeBlock>>;
}

const ACTIVE_TFS = ["30m", "1h"];
const COMING_SOON_TFS = ["2h", "4h"];

export default function Symbols({ data }: SymbolsProps) {
  const [model, setModel] = useState<RModel>("tp2_tp3_split");

  const blocks = data[model] ?? {};

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Symbols</h1>
      </div>

      <ModelSelector active={model} onChange={setModel} />

      {ACTIVE_TFS.map((tf) => {
        const block = blocks[tf];
        if (!block) return null;
        return (
          <SectionCard key={tf} title={tf}>
            <VolatilitySummary data={block.volatility} />
            <SymbolTable rows={block.symbols} />
          </SectionCard>
        );
      })}

      {COMING_SOON_TFS.map((tf) => (
        <div key={tf} className={styles.comingSoon}>
          <div className={styles.comingSoonOverlay}>Coming Soon</div>
          <SectionCard title={tf}>
            <div className={styles.comingSoonPlaceholder}>
              <span className={styles.comingSoonTf}>{tf}</span>
              <span className={styles.comingSoonSub}>Data collection in progress</span>
            </div>
          </SectionCard>
        </div>
      ))}
    </div>
  );
}