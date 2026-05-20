import { IconUsers, IconPhone, IconMessageCircle, IconCurrencyDollar } from "@tabler/icons-react";
import styles from "./analytics-dashboard.module.css";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend?: string;
  color: string;
}

function StatCard({ icon, label, value, trend, color }: StatCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardIcon} style={{ background: color + "22", color }}>
        {icon}
      </div>
      <div className={styles.cardInfo}>
        <span className={styles.cardLabel}>{label}</span>
        <span className={styles.cardValue}>{value}</span>
        {trend && <span className={styles.cardTrend}>{trend}</span>}
      </div>
    </div>
  );
}

export function AnalyticsDashboard() {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.sectionTitle}>Overview</h3>
      <div className={styles.grid}>
        <StatCard
          icon={<IconUsers size={22} />}
          label="Active Sessions"
          value="42"
          trend="+8 today"
          color="#7c3aed"
        />
        <StatCard
          icon={<IconPhone size={22} />}
          label="Numbers In Use"
          value="17"
          trend="3 expiring soon"
          color="#3b82f6"
        />
        <StatCard
          icon={<IconMessageCircle size={22} />}
          label="Total OTPs Received"
          value="113,498"
          trend="+234 today"
          color="#10b981"
        />
        <StatCard
          icon={<IconCurrencyDollar size={22} />}
          label="API Balance"
          value="$3.20"
          trend="Low"
          color="#f59e0b"
        />
      </div>
    </div>
  );
}
