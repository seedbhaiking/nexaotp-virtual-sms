import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import type { OtpMessage } from "~/data/mock-data";
import styles from "./otp-activity-feed.module.css";

interface OtpActivityFeedProps {
  messages: OtpMessage[];
}

function formatRelative(date: Date): string {
  const diff = Date.now() - date.getTime();
  if (diff < 60000) return "Just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return date.toLocaleTimeString();
}

export function OtpActivityFeed({ messages }: OtpActivityFeedProps) {
  const [query, setQuery] = useState("");

  const filtered = messages.filter(
    (m) =>
      m.service.toLowerCase().includes(query.toLowerCase()) ||
      m.phoneNumber.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.feed}>
      <div className={styles.feedHeader}>
        <div className={styles.searchWrapper}>
          <IconSearch size={14} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search platform, number..."
            className={styles.searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <span className={styles.count}>{filtered.length} entries</span>
      </div>
      <div className={styles.table}>
        <div className={styles.thead}>
          <span>Number</span>
          <span>Service</span>
          <span>OTP Code</span>
          <span>Time</span>
          <span>Status</span>
        </div>
        {filtered.map((msg) => (
          <div key={msg.id} className={styles.row}>
            <div className={styles.cell}>
              <span className={styles.phone}>{msg.phoneNumber}</span>
              <span className={styles.messagePrev}>{msg.message.slice(0, 50)}...</span>
            </div>
            <div className={styles.cell}>
              <span className={styles.service}>{msg.service}</span>
              <span className={styles.country}>{msg.countryFlag} {msg.country}</span>
            </div>
            <div className={styles.cell}>
              <span className={styles.otp}>••••••</span>
              <span className={styles.otpHint}>{msg.otpCode}</span>
            </div>
            <div className={styles.cell}>
              <span className={styles.time}>{formatRelative(msg.timestamp)}</span>
            </div>
            <div className={styles.cell}>
              <span className={`${styles.status} ${styles[msg.status]}`}>{msg.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
