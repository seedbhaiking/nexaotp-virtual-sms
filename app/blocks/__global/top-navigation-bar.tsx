import { Link } from 'react-router';
import { IconBolt, IconWallet, IconUser } from '@tabler/icons-react';
import styles from './top-navigation-bar.module.css';

interface TopNavigationBarProps {
  className?: string;
}

export function TopNavigationBar({ className }: TopNavigationBarProps) {
  return (
    <nav className={`${styles.navbar} ${className ?? ''}`}>
      <Link to="/" className={styles.logo}>
        <div className={styles.logoIcon}>
          <IconBolt size={18} />
        </div>
        <span className={styles.logoText}>NEXAOTP</span>
      </Link>

      <div className={styles.center}>
        <div className={styles.balanceBadge}>
          <IconWallet size={14} />
          <span>Balance: $3.20</span>
        </div>
        <div className={styles.statusBadge}>
          <span className={styles.statusDot} />
          <span>Online</span>
        </div>
      </div>

      <div className={styles.right}>
        <span className={styles.sessionLabel}>SESSION ACTIVE</span>
        <div className={styles.avatar}>
          <IconUser size={16} />
        </div>
      </div>
    </nav>
  );
}
