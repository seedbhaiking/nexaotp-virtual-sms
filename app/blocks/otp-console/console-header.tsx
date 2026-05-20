import { IconRefresh, IconMessageCircle } from "@tabler/icons-react";
import styles from "./console-header.module.css";

interface ConsoleHeaderProps {
  autoRefresh: boolean;
  onToggleAutoRefresh: () => void;
  onRefresh: () => void;
}

export function ConsoleHeader({ autoRefresh, onToggleAutoRefresh, onRefresh }: ConsoleHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.left}>
        <div className={styles.title}>
          <IconMessageCircle size={20} />
          OTP Console
        </div>
        <div className={styles.subtitle}>
          <span className={styles.liveDot} />
          Live OTP activity — auto-refreshes every 10s
        </div>
      </div>
      <div className={styles.right}>
        <label className={styles.autoRefresh}>
          <button
            className={`${styles.toggle} ${autoRefresh ? styles.on : ""}`}
            onClick={onToggleAutoRefresh}
            type="button"
            aria-label="Toggle auto refresh"
          >
            <span className={styles.toggleThumb} />
          </button>
          Auto {autoRefresh ? "On" : "Off"} · 10s
        </label>
        <button className={styles.refreshBtn} onClick={onRefresh} title="Refresh" type="button">
          <IconRefresh size={16} />
        </button>
      </div>
    </div>
  );
}
