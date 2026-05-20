import { IconCircleFilled } from "@tabler/icons-react";
import type { OtpMessage } from "../../data/mock-data";
import styles from "./otp-activity-feed.module.css";

const STATUS_COLORS: Record<OtpMessage["status"], string> = {
  received: "var(--color-success)",
  pending: "var(--color-warning)",
  failed: "var(--color-danger)",
};

function formatRelativeTime(date: Date): string {
  const diff = Date.now() - date.getTime();
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return "Just now";
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  return date.toLocaleTimeString();
}

interface OtpActivityFeedProps {
  messages: OtpMessage[];
}

export function OtpActivityFeed({ messages }: OtpActivityFeedProps) {
  if (messages.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No OTP messages received yet. Waiting for activity...</p>
      </div>
    );
  }

  return (
    <div className={styles.feed}>
      {messages.map((msg) => (
        <div key={msg.id} className={styles.row}>
          <div className={styles.phone}>
            <IconCircleFilled
              size={8}
              style={{ color: STATUS_COLORS[msg.status], flexShrink: 0 }}
            />
            <div>
              <div className={styles.phoneNumber}>{msg.phoneNumber}</div>
              <div className={styles.service}>{msg.service}</div>
            </div>
          </div>

          <div className={styles.messageCol}>
            <div className={styles.otpCode}>{msg.otpCode}</div>
            <div className={styles.messageText}>{msg.message}</div>
          </div>

          <div className={styles.metaCol}>
            <span className={styles.country}>
              {msg.countryFlag} {msg.country}
            </span>
            <span className={styles.timestamp}>{formatRelativeTime(msg.timestamp)}</span>
            <span
              className={styles.statusBadge}
              style={{ color: STATUS_COLORS[msg.status] }}
            >
              {msg.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
