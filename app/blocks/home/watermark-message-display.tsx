import { IconBell } from '@tabler/icons-react';
import { WATERMARK_MESSAGE } from '~/data/mock-data';
import styles from './watermark-message-display.module.css';

interface WatermarkMessageDisplayProps {
  className?: string;
}

export function WatermarkMessageDisplay({ className }: WatermarkMessageDisplayProps) {
  if (!WATERMARK_MESSAGE) return null;

  return (
    <div className={`${styles.banner} ${className ?? ''}`}>
      <div className={styles.iconWrap}>
        <IconBell size={18} />
      </div>
      <div className={styles.content}>
        <p className={styles.label}>System Notice</p>
        <p className={styles.message}>{WATERMARK_MESSAGE}</p>
      </div>
    </div>
  );
}
