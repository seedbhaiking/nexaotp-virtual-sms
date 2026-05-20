import { IconFingerprint, IconNetwork, IconCalendar } from "@tabler/icons-react";
import styles from "./session-information-panel.module.css";

interface SessionInformationPanelProps {
  sessionId: string;
  ip: string;
  createdAt: Date;
}

export function SessionInformationPanel({ sessionId, ip, createdAt }: SessionInformationPanelProps) {
  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>Session Information</h3>
      <div className={styles.grid}>
        <div className={styles.item}>
          <div className={styles.label}>
            <IconFingerprint size={14} />
            Session ID
          </div>
          <div className={styles.value} title={sessionId}>{sessionId}</div>
        </div>
        <div className={styles.item}>
          <div className={styles.label}>
            <IconNetwork size={14} />
            IP Address
          </div>
          <div className={styles.value}>{ip}</div>
        </div>
        <div className={styles.item}>
          <div className={styles.label}>
            <IconCalendar size={14} />
            Session Created
          </div>
          <div className={styles.value}>{createdAt.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
