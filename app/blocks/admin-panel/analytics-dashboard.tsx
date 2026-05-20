import {
  IconUsers,
  IconPhone,
  IconMessageCircle,
  IconWallet,
} from "@tabler/icons-react";
import { ACTIVE_SESSIONS, OTP_MESSAGES } from "../../data/mock-data";
import styles from "./analytics-dashboard.module.css";

const STATS = [
  {
    label: "Active Sessions",
    value: ACTIVE_SESSIONS.length,
    icon: IconUsers,
    color: "var(--color-primary)",
    bg: "var(--color-primary-muted)",
  },
  {
    label: "Active Numbers",
    value: ACTIVE_SESSIONS.filter((s) => s.allocatedNumber).length,
    icon: IconPhone,
    color: "var(--color-secondary)",
    bg: "var(--color-secondary-muted)",
  },
  {
    label: "Total OTPs Received",
    value: OTP_MESSAGES.length,
    icon: IconMessageCircle,
    color: "var(--color-success)",
    bg: "var(--color-success-muted)",
  },
  {
    label: "API Balance",
    value: "$3.20",
    icon: IconWallet,
    color: "var(--color-accent)",
    bg: "var(--color-accent-muted)",
  },
];

export function AnalyticsDashboard() {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>System Overview</h2>
      <div className={styles.grid}>
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className={styles.card}>
            <div className={styles.iconWrap} style={{ background: bg, color }}>
              <Icon size={22} />
            </div>
            <div className={styles.info}>
              <span className={styles.value}>{value}</span>
              <span className={styles.label}>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
