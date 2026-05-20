import { Link } from 'react-router';
import { IconPhone, IconMessages, IconShield } from '@tabler/icons-react';
import styles from './quick-actions-section.module.css';

interface QuickActionsSectionProps {
  className?: string;
}

export function QuickActionsSection({ className }: QuickActionsSectionProps) {
  return (
    <div className={`${styles.section} ${className ?? ''}`}>
      <p className={styles.title}>Quick Actions</p>
      <div className={styles.actions}>
        <Link to="/get-number" className={`${styles.btn} ${styles.btnPrimary}`}>
          <IconPhone size={16} />
          Get Number
        </Link>
        <Link to="/console" className={`${styles.btn} ${styles.btnSecondary}`}>
          <IconMessages size={16} />
          OTP Console
        </Link>
        <Link to="/admin" className={`${styles.btn} ${styles.btnAdmin}`}>
          <IconShield size={16} />
          Admin Panel
        </Link>
      </div>
    </div>
  );
}
