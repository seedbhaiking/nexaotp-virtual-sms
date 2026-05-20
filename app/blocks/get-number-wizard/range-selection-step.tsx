import { IconHash, IconCircleCheck } from "@tabler/icons-react";
import type { NumberRange } from "../../data/mock-data";
import styles from "./range-selection-step.module.css";

interface RangeSelectionStepProps {
  ranges: NumberRange[];
  selectedServiceId: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function RangeSelectionStep({ ranges, selectedServiceId, selectedId, onSelect }: RangeSelectionStepProps) {
  const filtered = ranges.filter((r) => r.serviceId === selectedServiceId);

  return (
    <div className={styles.step}>
      <h2 className={styles.heading}>Select Number Range</h2>
      <p className={styles.subheading}>Choose a prefix range for your virtual number</p>

      <div className={styles.list}>
        {filtered.map((range) => (
          <button
            key={range.id}
            className={`${styles.rangeRow} ${selectedId === range.id ? styles.selected : ""}`}
            onClick={() => onSelect(range.id)}
          >
            <div className={styles.prefixWrap}>
              <IconHash size={14} className={styles.hashIcon} />
              <span className={styles.prefix}>{range.prefix}</span>
            </div>
            <div className={styles.meta}>
              <span className={styles.service}>{range.serviceName}</span>
              <span className={styles.otps}>{range.totalOtps.toLocaleString()} OTPs processed</span>
            </div>
            {selectedId === range.id && (
              <IconCircleCheck size={18} className={styles.checkIcon} />
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className={styles.noRanges}>
          <p>No ranges available for the selected service.</p>
          <p>Please go back and choose a different service or country.</p>
        </div>
      )}
    </div>
  );
}
