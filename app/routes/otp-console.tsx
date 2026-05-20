import { useState, useEffect } from 'react';
import styles from './otp-console.module.css';
import { SidebarNavigation } from '~/blocks/otp-console/sidebar-navigation';
import { ActiveNumberHeader } from '~/blocks/otp-console/active-number-header';
import { AnalyticsCharts } from '~/blocks/otp-console/analytics-charts';
import { OtpActivityFeed } from '~/blocks/otp-console/otp-activity-feed';

const POLL_INTERVAL = 10_000;

export default function OtpConsole() {
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setRefreshKey((k) => k + 1), POLL_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => setRefreshKey((k) => k + 1);

  return (
    <div className={styles.page}>
      <SidebarNavigation />
      <main className={styles.main}>
        <h1 className={styles.heading}>Console</h1>
        <ActiveNumberHeader onRefresh={handleRefresh} />
        <AnalyticsCharts />
        <OtpActivityFeed refreshKey={refreshKey} />
      </main>
    </div>
  );
}
