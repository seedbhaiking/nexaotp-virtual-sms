import { useState } from "react";
import { IconBell, IconCheck, IconMessages, IconKey, IconTrophy, IconShieldCheck } from "@tabler/icons-react";
import styles from "./notifications.module.css";

const INITIAL_NOTIFS = [
  { id: 'n1', icon: 'otp', title: 'OTP Received', message: 'Your number +99298864IXXX received an OTP from Telegram.', time: '2 min ago', read: false },
  { id: 'n2', icon: 'trophy', title: 'New Rank Achieved', message: 'You moved up to rank #7 on the Top Users leaderboard!', time: '1 hr ago', read: false },
  { id: 'n3', icon: 'mission', title: 'Mission Complete', message: 'Daily mission "First OTP" completed. Reward unlocked: 2x Speed.', time: '2 hr ago', read: false },
  { id: 'n4', icon: 'api', title: 'API Key Created', message: 'A new API key sb_live_a8d5c093 was generated for your account.', time: 'Yesterday', read: true },
  { id: 'n5', icon: 'system', title: 'System Update', message: 'Engine 3 is now online with expanded country coverage.', time: '2 days ago', read: true },
];

const ICON_MAP: Record<string, React.ReactNode> = {
  otp: <IconMessages size={18} />,
  trophy: <IconTrophy size={18} />,
  mission: <IconCheck size={18} />,
  api: <IconKey size={18} />,
  system: <IconShieldCheck size={18} />,
};

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(INITIAL_NOTIFS);

  const unreadCount = notifs.filter((n) => !n.read).length;

  const markAll = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconBell size={24} />
        </div>
        <div className={styles.headerText}>
          <h1 className={styles.title}>
            Notifications
            {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
          </h1>
          <p className={styles.subtitle}>Stay updated on your activity</p>
        </div>
        {unreadCount > 0 && (
          <button className={styles.markAllBtn} onClick={markAll}>
            <IconCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      <div className={styles.list}>
        {notifs.map((n) => (
          <div
            key={n.id}
            className={`${styles.item} ${n.read ? '' : styles.unread}`}
            onClick={() => markRead(n.id)}
          >
            <div className={`${styles.itemIcon} ${styles[n.icon]}`}>
              {ICON_MAP[n.icon] ?? <IconBell size={18} />}
            </div>
            <div className={styles.itemContent}>
              <div className={styles.itemTitle}>{n.title}</div>
              <div className={styles.itemMsg}>{n.message}</div>
            </div>
            <div className={styles.itemMeta}>
              <span className={styles.itemTime}>{n.time}</span>
              {!n.read && <span className={styles.unreadDot} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
