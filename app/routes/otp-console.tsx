import { useState, useEffect, useRef } from "react";
import { SidebarNav } from "~/components/sidebar-nav/sidebar-nav";
import { ConsoleHeader } from "~/blocks/otp-console/console-header";
import { ActivityFeed } from "~/blocks/otp-console/activity-feed";
import { EmptyState } from "~/blocks/otp-console/empty-state";
import { AnalyticsCharts } from "~/blocks/otp-console/analytics-charts";
import { OTP_MESSAGES, MOCK_ACTIVE_NUMBER } from "~/data/mock-data";
import styles from "./otp-console.module.css";

const POLL_INTERVAL = 10_000;

export default function OtpConsolePage() {
  const hasNumber = !!MOCK_ACTIVE_NUMBER;
  const [messages, setMessages] = useState(OTP_MESSAGES);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const refresh = () => {
    // In real app: fetch from API. Here we just shuffle timestamps slightly.
    setMessages([...OTP_MESSAGES]);
  };

  useEffect(() => {
    if (!hasNumber || !autoRefresh) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(refresh, POLL_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hasNumber, autoRefresh]);

  return (
    <div className={styles.page}>
      <SidebarNav />
      <main className={styles.main}>
        <ConsoleHeader
          autoRefresh={autoRefresh}
          onToggleAutoRefresh={() => setAutoRefresh((v) => !v)}
          onRefresh={refresh}
        />
        {!hasNumber ? (
          <EmptyState />
        ) : (
          <ActivityFeed messages={messages} />
        )}
        <AnalyticsCharts messages={messages} />
      </main>
    </div>
  );
}
