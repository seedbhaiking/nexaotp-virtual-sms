import { IconBell } from "@tabler/icons-react";
import { WATERMARK_MESSAGE } from "~/data/mock-data";
import styles from "./watermark-message.module.css";

interface WatermarkMessageProps {
  message?: string;
}

export function WatermarkMessage({ message = WATERMARK_MESSAGE }: WatermarkMessageProps) {
  if (!message) return null;
  return (
    <div className={styles.banner}>
      <IconBell size={18} className={styles.icon} />
      <p className={styles.text}>{message}</p>
    </div>
  );
}
