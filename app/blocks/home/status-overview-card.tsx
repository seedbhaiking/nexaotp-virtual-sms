import { Link } from "react-router";
import {
  IconPhone,
  IconClock,
  IconSparkles,
  IconBolt,
} from "@tabler/icons-react";
import type { ActiveNumber } from "../../data/mock-data";
import { useCountdown } from "../../hooks/use-countdown";
import styles from "./status-overview-card.module.css";

interface StatusOverviewCardProps {
  activeNumber: ActiveNumber | null;
}

export function StatusOverviewCard({ activeNumber }: StatusOverviewCardProps) {
  const timeLeft = useCountdown(activeNumber?.expiresAt ?? null);

  if (!activeNumber) {
    return (
      <div className={styles.card}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <IconPhone size={32} />
          </div>
          <h2 className={styles.emptyTitle}>No Number Allocated</h2>
          <p className={styles.emptyDesc}>Get a virtual number to start receiving OTP codes</p>
          <Link to="/get-number" className={styles.getNumberBtn}>
            <IconBolt size={16} />
            Get a Number
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.activeBadge}>
            <span className={styles.activeDot} />
            Active
          </div>
          <span className={styles.serviceName}>{activeNumber.service}</span>
        </div>
        <div className={styles.timer}>
          <IconClock size={14} />
          <span className={styles.timerText}>{timeLeft}</span>
        </div>
      </div>

      <div className={styles.numberDisplay}>
        <div className={styles.numberLabel}>Your Virtual Number</div>
        <div className={styles.number}>
          <IconPhone size={18} className={styles.numberIcon} />
          {activeNumber.number}
        </div>
      </div>

      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Service</span>
          <span className={styles.metaValue}>
            <IconSparkles size={12} />
            {activeNumber.service}
          </span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Country</span>
          <span className={styles.metaValue}>
            {activeNumber.countryFlag} {activeNumber.country}
          </span>
        </div>
        <div className={styles.metaItem}>
          <span className={styles.metaLabel}>Expires In</span>
          <span className={`${styles.metaValue} ${styles.timerValue}`}>{timeLeft}</span>
        </div>
      </div>
    </div>
  );
}
