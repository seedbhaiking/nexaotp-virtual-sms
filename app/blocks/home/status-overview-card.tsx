import { IconPhone, IconClock, IconGlobe, IconApps } from "@tabler/icons-react";
import type { ActiveNumber } from "~/data/mock-data";
import styles from "./status-overview-card.module.css";

interface StatusOverviewCardProps {
  activeNumber: ActiveNumber | null;
}

function useCountdown(expiresAt: Date | null): string {
  if (!expiresAt) return "--:--";
  const diff = Math.max(0, expiresAt.getTime() - Date.now());
  const mins = Math.floor(diff / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return `${mins}m ${secs.toString().padStart(2, "0")}s`;
}

export function StatusOverviewCard({ activeNumber }: StatusOverviewCardProps) {
  const countdown = useCountdown(activeNumber ? activeNumber.expiresAt : null);

  if (!activeNumber) {
    return (
      <div className={styles.card}>
        <div className={styles.empty}>
          <IconPhone size={40} className={styles.emptyIcon} />
          <p className={styles.emptyTitle}>No Number Allocated</p>
          <p className={styles.emptyDesc}>Get a virtual number to start receiving OTPs</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.liveBadge}>ACTIVE</span>
        <span className={styles.countdown}>
          <IconClock size={14} />
          {countdown} remaining
        </span>
      </div>
      <div className={styles.number}>{activeNumber.number}</div>
      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <IconApps size={14} />
          <span>{activeNumber.service}</span>
        </div>
        <div className={styles.metaItem}>
          <IconGlobe size={14} />
          <span>{activeNumber.countryFlag} {activeNumber.country}</span>
        </div>
      </div>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${Math.max(0, Math.min(100, ((activeNumber.expiresAt.getTime() - Date.now()) / (30 * 60 * 1000)) * 100))}%` }}
        />
      </div>
    </div>
  );
}
