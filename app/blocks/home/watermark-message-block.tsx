import { IconSpeakerphone } from "@tabler/icons-react";
import styles from "./watermark-message-block.module.css";

interface WatermarkMessageBlockProps {
  message: string;
}

export function WatermarkMessageBlock({ message }: WatermarkMessageBlockProps) {
  if (!message) return null;

  return (
    <div className={styles.block}>
      <div className={styles.icon}>
        <IconSpeakerphone size={16} />
      </div>
      <p className={styles.message}>{message}</p>
    </div>
  );
}
