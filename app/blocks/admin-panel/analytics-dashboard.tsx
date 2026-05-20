import { IconUsers, IconPhone, IconMessageCircle, IconCurrencyDollar } from "@tabler/icons-react";
import { ACTIVE_SESSIONS, OTP_MESSAGES } from "~/data/mock-data";
import styles from "./analytics-dashboard.module.css";

const KPI_CARDS = [
  {
    label: "Active Sessions",
    value: ACTIVE_SESSIONS.length,
    icon: <IconUsers size={20} />,
    color: "var(--color-primary)",
    bg: "var(--color-primary-muted)",
  },
  {
    label: "Numbers Allocated",
    value: ACTIVE_SESSIONS.filter((s) => s.allocatedNumber).length,
    icon: <IconPhone size={20} />,
    color: "var(--color-secondary)",
    bg: "var(--color-secondary-muted)",
  },
  {
    label: "OTPs Received",
    value: OTP_MESSAGES.length,
    icon: <IconMessageCircle size={20} />,
    color: "var(--color-accent)",
    bg: "var(--color-accent-muted)",
  },
  {
    label: "API Balance",
    value: "$3.20",
    icon: <IconCurrencyDollar size={20} />,
    color: "var(--color-success)",
    bg: "var(--color-success-muted)",
  },
];

export function AnalyticsDashboard() {
  return (
    <div className={styles.grid}>
      {KPI_CARDS.map((kpi) => (
        <div key={kpi.label} className={styles.card}>
          <div className={styles.iconRow}>
            <div className={styles.icon} style={{ background: kpi.bg, color: kpi.color }}>{kpi.icon}</div>
          </div>
          <div className={styles.value}>{kpi.value}</div>
          <div className={styles.label}>{kpi.label}</div>
        </div>
      ))}
    </div>
  );
}
