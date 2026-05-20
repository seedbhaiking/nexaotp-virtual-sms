import { IconUsers, IconPhone, IconMessages, IconWallet } from '@tabler/icons-react';
import { ACTIVE_SESSIONS } from '~/data/mock-data';
import styles from './analytics-dashboard.module.css';

interface AnalyticsDashboardProps {
  className?: string;
}

export function AnalyticsDashboard({ className }: AnalyticsDashboardProps) {
  const activeNumbers = ACTIVE_SESSIONS.filter((s) => s.allocatedNumber).length;

  const KPI_ITEMS = [
    { label: 'Active Sessions', icon: <IconUsers size={14} />, value: ACTIVE_SESSIONS.length, sub: 'Current users online' },
    { label: 'Active Numbers', icon: <IconPhone size={14} />, value: activeNumbers, sub: 'Numbers in use' },
    { label: 'Total OTPs', icon: <IconMessages size={14} />, value: '113,852', sub: 'OTPs processed' },
    { label: 'API Balance', icon: <IconWallet size={14} />, value: '$3.20', sub: 'Available credits' },
  ];

  return (
    <div className={`${styles.grid} ${className ?? ''}`}>
      {KPI_ITEMS.map((kpi) => (
        <div key={kpi.label} className={styles.kpiCard}>
          <p className={styles.kpiLabel}>{kpi.icon} {kpi.label}</p>
          <p className={styles.kpiValue}>{kpi.value}</p>
          <p className={styles.kpiSub}>{kpi.sub}</p>
        </div>
      ))}
    </div>
  );
}
