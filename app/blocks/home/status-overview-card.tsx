import { useState, useEffect } from 'react';
import { IconClock, IconPhone, IconWorld } from '@tabler/icons-react';
import { MOCK_ACTIVE_NUMBER } from '~/data/mock-data';
import styles from './status-overview-card.module.css';

function useCountdown(expiresAt: Date | null) {
  const [remaining, setRemaining] = useState<number>(0);

  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => setRemaining(Math.max(0, expiresAt.getTime() - Date.now()));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  return remaining;
}

function formatTime(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

interface StatusOverviewCardProps {
  className?: string;
}

export function StatusOverviewCard({ className }: StatusOverviewCardProps) {
  const activeNumber = MOCK_ACTIVE_NUMBER;
  const remaining = useCountdown(activeNumber?.expiresAt ?? null);
  const isExpired = remaining === 0;

  if (!activeNumber) {
    return (
      <div className={`${styles.card} ${className ?? ''}`}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📵</div>
          <p className={styles.emptyTitle}>No number allocated</p>
          <p className={styles.emptyText}>Get a virtual number to start receiving OTPs</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${className ?? ''}`}>
      <div className={styles.header}>
        <span className={styles.title}>Active Virtual Number</span>
        <span className={`${styles.leaseTag} ${isExpired ? styles.expired : ''}`}>
          {isExpired ? 'Expired' : 'Active Lease'}
        </span>
      </div>

      <div className={styles.number}>{activeNumber.number}</div>

      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <IconPhone size={12} />
          {activeNumber.service}
        </span>
        <span className={styles.metaItem}>
          <IconWorld size={12} />
          {activeNumber.countryFlag} {activeNumber.country}
        </span>
      </div>

      <div className={styles.countdown}>
        <IconClock size={16} color="var(--color-text-muted)" />
        <span className={styles.countdownLabel}>Expires in</span>
        <span className={styles.countdownTime}>{formatTime(remaining)}</span>
      </div>
    </div>
  );
}
