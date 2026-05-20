import { IconBell } from "@tabler/icons-react";
import styles from "./watermark-message-display.module.css";

interface WatermarkMessageDisplayProps {
  message: string;
}

export function WatermarkMessageDisplay({ message }: WatermarkMessageDisplayProps) {
  if (!message) return null;
  return (
    <div className={styles.banner}>
      <IconBell size={16} className={styles.icon} />
      <p className={styles.message}>{message}</p>
    </div>
  );
}
