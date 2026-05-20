import { useState } from "react";
import { IconTrash, IconClock, IconDatabaseImport } from "@tabler/icons-react";
import styles from "./data-maintenance.module.css";

export function DataMaintenance() {
  const [lastMaintenance, setLastMaintenance] = useState<Date | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState("");

  const runMaintenance = (type: string) => {
    setIsRunning(true);
    setMessage("");
    setTimeout(() => {
      setLastMaintenance(new Date());
      setIsRunning(false);
      setMessage(`${type} completed successfully.`);
      setTimeout(() => setMessage(""), 5000);
    }, 1500);
  };

  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Data Maintenance</h2>

      {lastMaintenance && (
        <div className={styles.lastRun}>
          <IconClock size={14} />
          Last maintenance: {lastMaintenance.toLocaleString()}
        </div>
      )}

      {message && <div className={styles.successMsg}>{message}</div>}

      <div className={styles.actions}>
        <div className={styles.actionCard}>
          <div className={styles.actionIcon} style={{ background: "var(--color-warning-muted)", color: "var(--color-warning)" }}>
            <IconClock size={20} />
          </div>
          <div className={styles.actionInfo}>
            <div className={styles.actionLabel}>Expire Old Leases</div>
            <div className={styles.actionDesc}>Mark number leases older than 30 minutes as expired</div>
          </div>
          <button
            className={styles.runBtn}
            onClick={() => runMaintenance("Lease expiration")}
            disabled={isRunning}
          >
            {isRunning ? "Running..." : "Run"}
          </button>
        </div>

        <div className={styles.actionCard}>
          <div className={styles.actionIcon} style={{ background: "var(--color-danger-muted)", color: "var(--color-danger)" }}>
            <IconTrash size={20} />
          </div>
          <div className={styles.actionInfo}>
            <div className={styles.actionLabel}>Purge Expired Sessions</div>
            <div className={styles.actionDesc}>Remove session data older than 24 hours from database</div>
          </div>
          <button
            className={styles.runBtn}
            onClick={() => runMaintenance("Session purge")}
            disabled={isRunning}
          >
            {isRunning ? "Running..." : "Run"}
          </button>
        </div>

        <div className={styles.actionCard}>
          <div className={styles.actionIcon} style={{ background: "var(--color-secondary-muted)", color: "var(--color-secondary)" }}>
            <IconDatabaseImport size={20} />
          </div>
          <div className={styles.actionInfo}>
            <div className={styles.actionLabel}>Full Database Cleanup</div>
            <div className={styles.actionDesc}>Run all maintenance tasks including logs compaction</div>
          </div>
          <button
            className={styles.runBtn}
            onClick={() => runMaintenance("Full cleanup")}
            disabled={isRunning}
          >
            {isRunning ? "Running..." : "Run"}
          </button>
        </div>
      </div>
    </div>
  );
}
