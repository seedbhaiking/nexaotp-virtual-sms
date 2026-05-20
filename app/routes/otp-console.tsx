import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { ConsoleHeader } from "../blocks/otp-console/console-header";
import { EmptyState } from "../blocks/otp-console/empty-state";
import { AnalyticsCharts } from "../blocks/otp-console/analytics-charts";
import { OtpActivityFeed } from "../blocks/otp-console/otp-activity-feed";
import { SearchAndFilterBar } from "../blocks/otp-console/search-and-filter-bar";
import { MOCK_ACTIVE_NUMBER, OTP_MESSAGES } from "../data/mock-data";
import type { OtpMessage } from "../data/mock-data";
import styles from "./otp-console.module.css";

const POLL_INTERVAL_MS = 10_000;

export default function OtpConsolePage() {
  const { engine = '1' } = useParams();
  const [messages, setMessages] = useState<OtpMessage[]>(OTP_MESSAGES);
  const [query, setQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("today");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const activeNumber = MOCK_ACTIVE_NUMBER;

  useEffect(() => {
    if (!autoRefresh || !activeNumber) return;
    const id = setInterval(() => {
      // In production this would fetch from API; here we just use mock data
      setMessages([...OTP_MESSAGES]);
    }, POLL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [autoRefresh, activeNumber]);

  const filteredMessages = messages.filter((m) => {
    const matchesQuery =
      !query ||
      m.phoneNumber.toLowerCase().includes(query.toLowerCase()) ||
      m.service.toLowerCase().includes(query.toLowerCase());
    return matchesQuery;
  });

  const handleRefresh = () => setMessages([...OTP_MESSAGES]);

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Console {engine}</h1>
        <p className={styles.pageSubtitle}>Engine {engine} — Real-time incoming OTP messages</p>
      </div>

      <ConsoleHeader
        activeNumber={activeNumber}
        onRefresh={handleRefresh}
        autoRefresh={autoRefresh}
        onToggleAutoRefresh={() => setAutoRefresh((v) => !v)}
      />

      {!activeNumber ? (
        <EmptyState />
      ) : (
        <>
          <AnalyticsCharts />

          <div className={styles.feedSection}>
            <SearchAndFilterBar
              query={query}
              onQueryChange={setQuery}
              dateFilter={dateFilter}
              onDateFilterChange={setDateFilter}
              totalCount={filteredMessages.length}
            />
            <OtpActivityFeed messages={filteredMessages} />
          </div>
        </>
      )}
    </div>
  );
}
