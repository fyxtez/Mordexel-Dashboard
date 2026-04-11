import { ALL_MODELS, R_MODEL_LABELS, type RModel } from "@/types/expectancy-stats";
import styles from "./ModelSelector.module.css";

interface ModelSelectorProps {
  active: RModel;
  onChange: (model: RModel) => void;
}

export default function ModelSelector({ active, onChange }: ModelSelectorProps) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Model</span>
      <div className={styles.chips}>
        {ALL_MODELS.map((m) => (
          <button
            key={m}
            className={`${styles.chip} ${active === m ? styles.active : ""}`}
            onClick={() => onChange(m)}
          >
            {R_MODEL_LABELS[m]}
          </button>
        ))}
      </div>
    </div>
  );
}