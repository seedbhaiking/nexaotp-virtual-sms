import { useState } from 'react';
import { Link } from 'react-router';
import { IconMessages, IconRefresh, IconPhone, IconWorld } from '@tabler/icons-react';
import { MOCK_ACTIVE_NUMBER } from '~/data/mock-data';
import styles from './active-number-header.module.css';

interface ActiveNumberHeaderProps {
  onRefresh: () => void;
  className?: string;
}

export function ActiveNumberHeader({ onRefresh, className }: ActiveNumberHeaderProps) {
  const [autoRefresh, setAutoRefresh] = useState(true);
  const activeNumber = MOCK_ACTIVE_NUMBER;

  if (!activeNumber) {
    return (
      <div className={`${styles.header} ${className ?? ''}`}>
        <div className={styles.emptyCard}>
          <div className={styles.emptyIcon}>📱</div>
          <p className={styles.emptyTitle}>No number allocated</p>
          <p className={styles.emptyText}>Get a number to start receiving OTPs</p>
          <Link to="/get-number" className={styles.getNumberLink}>
            <IconPhone size={14} /> Get a Number
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.header} ${className ?? ''}`}>
      <div className={styles.titleRow}>
        <div className={styles.titleGroup}>
          <div className={styles.iconWrap}>
            <IconMessages size={18} />
          </div>
          <div className={styles.titleText}>
            <h2>OTP Console</h2>
            <p className={styles.subtitle}>
              <span className={styles.dot} />
              Live OTP activity — auto-refreshes every 10s
            </p>
          </div>
        </div>
        <div className={styles.controls}>
          <label className={styles.autoRefresh}>
            <button
              className={`${styles.toggle} ${autoRefresh ? styles.on : ''}`}
              onClick={() => setAutoRefresh((v) => !v)}
              aria-label="Toggle auto-refresh"
            />
            Auto 10s
          </label>
          <button className={styles.refreshBtn} onClick={onRefresh} aria-label="Refresh">
            <IconRefresh size={15} />
          </button>
        </div>
      </div>
      <div className={styles.infoRow}>
        <span className={styles.infoBadge}>
          <IconPhone size={12} />
          {activeNumber.number}
        </span>
        <span className={styles.infoBadge}>
          {activeNumber.service}
        </span>
        <span className={styles.infoBadge}>
          <IconWorld size={12} />
          {activeNumber.countryFlag} {activeNumber.country}
        </span>
      </div>
    </div>
  );
}
