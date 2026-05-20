import { IconFingerprint, IconNetwork, IconCalendar } from "@tabler/icons-react";
import styles from "./session-information.module.css";

const MOCK_SESSION = {
  id: "sess_a1b2c3d4",
  ip: "192.168.1.45",
  createdAt: new Date(Date.now() - 1000 * 60 * 5),
};

export function SessionInformation() {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Session Information</h3>
      <div className={styles.grid}>
        <div className={styles.item}>
          <div className={styles.itemIcon}>
            <IconFingerprint size={16} />
          </div>
          <div className={styles.itemContent}>
            <span className={styles.itemLabel}>Session ID</span>
            <span className={styles.itemValue}>{MOCK_SESSION.id}</span>
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.itemIcon}>
            <IconNetwork size={16} />
          </div>
          <div className={styles.itemContent}>
            <span className={styles.itemLabel}>IP Address</span>
            <span className={styles.itemValue}>{MOCK_SESSION.ip}</span>
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.itemIcon}>
            <IconCalendar size={16} />
          </div>
          <div className={styles.itemContent}>
            <span className={styles.itemLabel}>Session Started</span>
            <span className={styles.itemValue}>{MOCK_SESSION.createdAt.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
