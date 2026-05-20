import { NUMBER_RANGES } from '~/data/mock-data';
import styles from './wizard-step-3-range-selection.module.css';

interface WizardStep3Props {
  serviceId: string;
  selectedRangeId: string | null;
  onSelect: (rangeId: string) => void;
  className?: string;
}

export function WizardStep3RangeSelection({ serviceId, selectedRangeId, onSelect, className }: WizardStep3Props) {
  const ranges = NUMBER_RANGES.filter((r) => r.serviceId === serviceId);

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <h2 className={styles.title}>Select Number Range</h2>
      <p className={styles.subtitle}>Choose a number prefix range to allocate from</p>
      <div className={styles.list}>
        {ranges.length === 0 && <p className={styles.empty}>No ranges available for this service</p>}
        {ranges.map((range) => (
          <div
            key={range.id}
            className={`${styles.rangeItem} ${selectedRangeId === range.id ? styles.selected : ''}`}
            onClick={() => onSelect(range.id)}
          >
            <span className={styles.hash}>#</span>
            <span className={styles.prefix}>{range.prefix}</span>
            <div className={styles.meta}>
              <span className={styles.otps}>{range.totalOtps.toLocaleString()}</span>
              <span className={styles.label}>Total OTPs</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
