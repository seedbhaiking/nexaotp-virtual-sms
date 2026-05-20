import { useState, useEffect, useCallback } from "react";
import { MOCK_ACTIVE_NUMBER, OTP_MESSAGES, SERVICES, COUNTRIES } from "~/data/mock-data";
import { ConsoleHeader } from "~/blocks/otp-console/console-header";
import { RefreshControls } from "~/blocks/otp-console/refresh-controls";
import { AnalyticsCharts } from "~/blocks/otp-console/analytics-charts";
import { OtpActivityFeed } from "~/blocks/otp-console/otp-activity-feed";
import { EmptyStateMessage } from "~/blocks/otp-console/empty-state-message";
import styles from "./otp-console.module.css";

const SERVICE_CHART_DATA = SERVICES.slice(0, 6).map((s) => ({
  label: s.name,
  value: s.totalOtps,
}));

const COUNTRY_CHART_DATA = COUNTRIES.slice(0, 6).map((c) => ({
  label: c.name,
  value: Math.floor(Math.random() * 8000) + 1000,
}));

export default function OtpConsolePage() {
  const [messages, setMessages] = useState(OTP_MESSAGES);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 600);
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(refresh, 10000);
    return () => clearInterval(id);
  }, [autoRefresh, refresh]);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <div>
            <h1 className={styles.pageTitle}>OTP Console</h1>
            <p className={styles.pageSubtitle}>Live OTP activity &mdash; auto-refreshes every 10s</p>
          </div>
          <RefreshControls
            onRefresh={refresh}
            autoRefresh={autoRefresh}
            onToggleAuto={() => setAutoRefresh((v) => !v)}
            lastUpdated={lastUpdated}
            isRefreshing={isRefreshing}
          />
        </div>
        <ConsoleHeader activeNumber={MOCK_ACTIVE_NUMBER} />
        <AnalyticsCharts serviceData={SERVICE_CHART_DATA} countryData={COUNTRY_CHART_DATA} />
        {messages.length === 0 ? (
          <EmptyStateMessage />
        ) : (
          <OtpActivityFeed messages={messages} />
        )}
      </div>
    </main>
  );
}
