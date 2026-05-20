import { useState } from 'react';
import { useNavigate } from 'react-router';
import { IconBolt, IconArrowLeft } from '@tabler/icons-react';
import { SERVICES, COUNTRIES, NUMBER_RANGES } from '~/data/mock-data';
import styles from './confirmation-and-allocation.module.css';

interface ConfirmationAndAllocationProps {
  serviceId: string;
  countryId: string;
  rangeId: string;
  onBack: () => void;
  className?: string;
}

export function ConfirmationAndAllocation({ serviceId, countryId, rangeId, onBack, className }: ConfirmationAndAllocationProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const service = SERVICES.find((s) => s.id === serviceId);
  const country = COUNTRIES.find((c) => c.id === countryId);
  const range = NUMBER_RANGES.find((r) => r.id === rangeId);

  const handleConfirm = async () => {
    setLoading(true);
    // Simulate API allocation
    await new Promise((res) => setTimeout(res, 1500));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => navigate('/'), 1200);
  };

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <h2 className={styles.title}>Confirm Allocation</h2>
      <div className={styles.card}>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Service</span>
          <span className={styles.rowValue}>{service?.icon} {service?.name}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Country</span>
          <span className={styles.rowValue}>{country?.flag} {country?.name}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Number Range</span>
          <span className={styles.rowValue}>#{range?.prefix}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Lease Duration</span>
          <span className={styles.rowValue}>30 minutes</span>
        </div>
      </div>

      {success && <p className={styles.successMsg}>✓ Number allocated! Redirecting to dashboard...</p>}

      <div className={styles.actions}>
        <button className={styles.btnBack} onClick={onBack} disabled={loading || success}>
          <IconArrowLeft size={14} /> Back
        </button>
        <button className={styles.btnConfirm} onClick={handleConfirm} disabled={loading || success}>
          <IconBolt size={14} />
          {loading ? 'Allocating...' : 'Confirm & Get Number'}
        </button>
      </div>
    </div>
  );
}
