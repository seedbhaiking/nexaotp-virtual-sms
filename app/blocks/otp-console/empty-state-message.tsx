import { IconMessageOff } from "@tabler/icons-react";
import styles from "./empty-state-message.module.css";

export function EmptyStateMessage() {
  return (
    <div className={styles.empty}>
      <IconMessageOff size={48} className={styles.icon} />
      <p className={styles.title}>No OTPs received yet</p>
      <p className={styles.desc}>
        Use your allocated virtual number for verification. OTPs will appear here automatically.
      </p>
    </div>
  );
}
