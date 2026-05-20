import { useState } from "react";
import { IconRefresh, IconPhone, IconClock } from "@tabler/icons-react";
import type { ActiveNumber } from "../../data/mock-data";
import { useCountdown } from "../../hooks/use-countdown";
import styles from "./console-header.module.css";

interface ConsoleHeaderProps {
  activeNumber: ActiveNumber | null;
  onRefresh: () => void;
  autoRefresh: boolean;
  onToggleAutoRefresh: () => void;
}

export function ConsoleHeader({ activeNumber, onRefresh, autoRefresh, onToggleAutoRefresh }: ConsoleHeaderProps) {
  const timeLeft = useCountdown(activeNumber?.expiresAt ?? null);

  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <div className={styles.titleRow}>
          <IconPhone size={20} className={styles.titleIcon} />
          <h2 className={styles.title}>OTP Console</h2>
        </div>
        <p className={styles.subtitle}>
          {activeNumber
            ? `Active: ${activeNumber.number} — ${activeNumber.service}`
            : "No number allocated"}
        </p>
      </div>

      <div className={styles.controls}>
        {activeNumber && (
          <div className={styles.timerBadge}>
            <IconClock size={14} />
            <span>{timeLeft}</span>
          </div>
        )}

        <label className={styles.autoToggle}>
          <span className={styles.autoLabel}>Auto</span>
          <input
            type="checkbox"
            className={styles.checkbox}
            checked={autoRefresh}
            onChange={onToggleAutoRefresh}
          />
          <span className={styles.autoSec}>10s</span>
        </label>

        <button className={styles.refreshBtn} onClick={onRefresh} aria-label="Refresh">
          <IconRefresh size={16} />
        </button>
      </div>
    </div>
  );
}
