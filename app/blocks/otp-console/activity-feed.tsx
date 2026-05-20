import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import type { OtpMessage } from "~/data/mock-data";
import styles from "./activity-feed.module.css";

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}

interface ActivityFeedProps {
  messages: OtpMessage[];
}

export function ActivityFeed({ messages }: ActivityFeedProps) {
  const [query, setQuery] = useState("");
  const filtered = messages.filter(
    (m) =>
      m.phoneNumber.toLowerCase().includes(query.toLowerCase()) ||
      m.service.toLowerCase().includes(query.toLowerCase()) ||
      m.otpCode.includes(query)
  );

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <IconSearch size={14} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.search}
            placeholder="Search platform, number..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <span className={styles.count}>{filtered.length} entries</span>
      </div>
      <div className={styles.table}>
        <table>
          <thead>
            <tr>
              <th>Phone &amp; Status</th>
              <th>OTP / SMS</th>
              <th>Country</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((msg) => (
              <tr key={msg.id}>
                <td>
                  <div className={styles.phone}>{msg.phoneNumber}</div>
                  <div className={styles.service}>{msg.service}</div>
                </td>
                <td>
                  <div className={styles.otp}>{msg.otpCode}</div>
                  <div className={styles.service}>{msg.message.slice(0, 40)}...</div>
                </td>
                <td>
                  <span className={styles.flag}>{msg.countryFlag}</span>
                  {msg.country}
                </td>
                <td>
                  <div className={styles.timestamp}>{timeAgo(msg.timestamp)}</div>
                  <div className={`${styles.statusBadge} ${styles[msg.status]}`}>{msg.status}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
