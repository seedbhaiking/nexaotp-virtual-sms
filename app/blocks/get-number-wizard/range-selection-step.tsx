import { NUMBER_RANGES, type NumberRange } from "~/data/mock-data";
import styles from "./range-selection-step.module.css";

interface RangeSelectionStepProps {
  selectedServiceId: string | null;
  selectedRangeId: string | null;
  onSelect: (range: NumberRange) => void;
}

export function RangeSelectionStep({ selectedServiceId, selectedRangeId, onSelect }: RangeSelectionStepProps) {
  const ranges = NUMBER_RANGES.filter((r) => !selectedServiceId || r.serviceId === selectedServiceId);

  return (
    <div className={styles.list}>
      {ranges.length === 0 ? (
        <div className={styles.empty}>No ranges available for this service</div>
      ) : (
        ranges.map((range) => (
          <button
            key={range.id}
            className={`${styles.item} ${selectedRangeId === range.id ? styles.selected : ""}`}
            onClick={() => onSelect(range)}
            type="button"
          >
            <span className={styles.prefix}># {range.prefix}</span>
            <div className={styles.meta}>
              <span className={styles.service}>{range.serviceName}</span>
              <span className={styles.otps}>{range.totalOtps.toLocaleString()} OTPs</span>
            </div>
          </button>
        ))
      )}
    </div>
  );
}
