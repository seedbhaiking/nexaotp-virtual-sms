import { IconRefresh, IconClock } from "@tabler/icons-react";
import styles from "./refresh-controls.module.css";

interface RefreshControlsProps {
  onRefresh: () => void;
  autoRefresh: boolean;
  onToggleAuto: () => void;
  lastUpdated: Date;
  isRefreshing: boolean;
}

export function RefreshControls({
  onRefresh,
  autoRefresh,
  onToggleAuto,
  lastUpdated,
  isRefreshing,
}: RefreshControlsProps) {
  return (
    <div className={styles.controls}>
      <button className={`${styles.refreshBtn} ${isRefreshing ? styles.spinning : ""}`} onClick={onRefresh}>
        <IconRefresh size={16} />
        Refresh
      </button>
      <label className={styles.autoToggle}>
        <span>Auto</span>
        <div
          className={`${styles.toggle} ${autoRefresh ? styles.toggleOn : ""}`}
          onClick={onToggleAuto}
          role="switch"
          aria-checked={autoRefresh}
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && onToggleAuto()}
        >
          <div className={styles.toggleThumb} />
        </div>
        <span className={styles.interval}>10s</span>
      </label>
      <div className={styles.lastUpdate}>
        <IconClock size={13} />
        <span>Updated {lastUpdated.toLocaleTimeString()}</span>
      </div>
    </div>
  );
}
