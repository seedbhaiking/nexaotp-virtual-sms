import { useState, useCallback } from 'react';
import { IconSearch, IconRefresh, IconFileReport } from '@tabler/icons-react';
import { OTP_MESSAGES } from '~/data/mock-data';
import type { OtpMessage } from '~/data/mock-data';
import styles from './otp-activity-feed.module.css';

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  return `${Math.floor(diff / 3600000)}h ago`;
}

interface OtpActivityFeedProps {
  refreshKey?: number;
  className?: string;
}

export function OtpActivityFeed({ refreshKey, className }: OtpActivityFeedProps) {
  const [query, setQuery] = useState('');

  const filtered = OTP_MESSAGES.filter(
    (m) =>
      m.phoneNumber.toLowerCase().includes(query.toLowerCase()) ||
      m.service.toLowerCase().includes(query.toLowerCase()) ||
      m.otpCode.includes(query) ||
      m.country.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <div className={styles.feedHeader}>
        <span className={styles.feedTitle}>
          <IconFileReport size={16} />
          5-Min Report
        </span>
        <span className={styles.reportInfo}>Next report: 4m 44s</span>
        <span className={styles.count}>{filtered.length} entries</span>
      </div>

      <div className={styles.searchWrap}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search platform, number..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Phone & Status</th>
            <th className={styles.th}>OTP / SMS</th>
            <th className={styles.th}>Country</th>
            <th className={styles.th}>Time</th>
            <th className={styles.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((msg) => (
            <tr key={msg.id} className={styles.tr}>
              <td className={styles.td}>
                <div className={styles.numberCell}>
                  <span className={styles.phoneNum}>{msg.phoneNumber}</span>
                  <span className={styles.serviceTag}>{msg.service}</span>
                </div>
              </td>
              <td className={styles.td}>
                <div className={styles.numberCell}>
                  <span className={styles.otpCode}>{msg.otpCode}</span>
                  <span className={styles.msgText}>{msg.message}</span>
                </div>
              </td>
              <td className={styles.td}>
                <span className={styles.countryCell}>
                  {msg.countryFlag} {msg.country}
                </span>
              </td>
              <td className={styles.td}>
                <span className={styles.timestamp}>{timeAgo(msg.timestamp)}</span>
              </td>
              <td className={styles.td}>
                <span className={`${styles.statusBadge} ${styles[msg.status]}`}>{msg.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
