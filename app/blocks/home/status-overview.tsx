import { useState, useEffect } from "react";
import { IconPhone, IconPhoneOff } from "@tabler/icons-react";
import { MOCK_ACTIVE_NUMBER, type ActiveNumber } from "~/data/mock-data";
import styles from "./status-overview.module.css";

const LEASE_DURATION_MS = 30 * 60 * 1000;

function useCountdown(expiresAt: Date | null) {
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    if (!expiresAt) return;
    const tick = () => setRemaining(Math.max(0, expiresAt.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiresAt]);

  return remaining;
}

function formatMs(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface StatusOverviewProps {
  activeNumber?: ActiveNumber | null;
}

export function StatusOverview({ activeNumber = MOCK_ACTIVE_NUMBER }: StatusOverviewProps) {
  const remaining = useCountdown(activeNumber?.expiresAt ?? null);
  const pct = activeNumber ? (remaining / LEASE_DURATION_MS) * 100 : 0;

  if (!activeNumber) {
    return (
      <div className={styles.card}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}><IconPhoneOff size={24} /></div>
          <p className={styles.emptyTitle}>No Number Allocated</p>
          <p className={styles.emptyDesc}>Get a virtual number to start receiving OTP messages.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <IconPhone size={20} />
          Active Number
        </h2>
        <span className={styles.activeBadge}>
          <span className={styles.dot} />
          Active
        </span>
      </div>

      <div className={styles.activeGrid}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Number</span>
          <span className={styles.statValueLg}>{activeNumber.number}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Service</span>
          <span className={styles.statValue}>{activeNumber.service}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Country</span>
          <span className={styles.statValue}>{activeNumber.countryFlag} {activeNumber.country}</span>
        </div>
      </div>

      <div className={styles.timerBar}>
        <div className={styles.timerLabel}>
          <span>Time remaining</span>
          <span>{formatMs(remaining)}</span>
        </div>
        <div className={styles.timerTrack}>
          <div className={styles.timerFill} style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
