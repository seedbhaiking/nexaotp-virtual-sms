import type { NumberRange, Service, Country } from "~/data/mock-data";
import styles from "./number-range-selection-step.module.css";

interface NumberRangeSelectionStepProps {
  ranges: NumberRange[];
  selectedService: Service;
  selectedCountry: Country;
  selected: NumberRange | null;
  onSelect: (range: NumberRange) => void;
}

export function NumberRangeSelectionStep({
  ranges,
  selectedService,
  selectedCountry,
  selected,
  onSelect,
}: NumberRangeSelectionStepProps) {
  const available = ranges.filter((r) => r.serviceId === selectedService.id);

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Select Number Range</h2>
      <p className={styles.subtitle}>
        {selectedService.icon} {selectedService.name} &middot; {selectedCountry.flag} {selectedCountry.name}
      </p>
      <div className={styles.list}>
        {available.map((range) => (
          <button
            key={range.id}
            className={`${styles.rangeItem} ${selected?.id === range.id ? styles.selected : ""}`}
            onClick={() => onSelect(range)}
          >
            <div className={styles.prefix}>#{range.prefix}</div>
            <div className={styles.meta}>
              <span>{range.serviceName}</span>
              <span className={styles.otps}>{range.totalOtps.toLocaleString()} OTPs processed</span>
            </div>
            <span className={styles.badge}>Available</span>
          </button>
        ))}
        {available.length === 0 && (
          <p className={styles.empty}>No ranges available for this selection. Try a different service or country.</p>
        )}
      </div>
    </div>
  );
}
