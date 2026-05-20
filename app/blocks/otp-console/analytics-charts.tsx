import { IconChartBar, IconWorld } from "@tabler/icons-react";
import { SERVICES, COUNTRIES } from "~/data/mock-data";
import type { OtpMessage } from "~/data/mock-data";
import styles from "./analytics-charts.module.css";

interface AnalyticsChartsProps {
  messages: OtpMessage[];
}

export function AnalyticsCharts({ messages }: AnalyticsChartsProps) {
  // Count by service
  const serviceMap: Record<string, number> = {};
  messages.forEach((m) => { serviceMap[m.service] = (serviceMap[m.service] ?? 0) + 1; });
  const maxService = Math.max(1, ...Object.values(serviceMap));

  // Count by country
  const countryMap: Record<string, number> = {};
  messages.forEach((m) => { countryMap[m.country] = (countryMap[m.country] ?? 0) + 1; });
  const maxCountry = Math.max(1, ...Object.values(countryMap));

  const serviceEntries = SERVICES.filter((s) => serviceMap[s.name]).map((s) => ({
    label: s.name,
    count: serviceMap[s.name] ?? 0,
  }));

  const countryEntries = COUNTRIES.filter((c) => countryMap[c.name]).map((c) => ({
    label: c.name,
    count: countryMap[c.name] ?? 0,
  }));

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitle}><IconChartBar size={16} /> Service / Platform</div>
          <div className={styles.liveBadge}><span className={styles.liveDot} /> LIVE</div>
        </div>
        <div className={styles.bars}>
          {serviceEntries.map((entry) => (
            <div key={entry.label} className={styles.barGroup}>
              <div className={styles.bar} style={{ height: `${(entry.count / maxService) * 80}px` }} />
              <span className={styles.barLabel}>{entry.label}</span>
            </div>
          ))}
          {serviceEntries.length === 0 && <span style={{ color: "var(--color-text-muted)", fontSize: "var(--text-xs)" }}>No data yet</span>}
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitle}><IconWorld size={16} /> Country</div>
        </div>
        <div className={styles.bars}>
          {countryEntries.map((entry) => (
            <div key={entry.label} className={styles.barGroup}>
              <div className={styles.bar} style={{ height: `${(entry.count / maxCountry) * 80}px`, background: "linear-gradient(180deg, var(--color-accent), var(--color-secondary))" }} />
              <span className={styles.barLabel}>{entry.label}</span>
            </div>
          ))}
          {countryEntries.length === 0 && <span style={{ color: "var(--color-text-muted)", fontSize: "var(--text-xs)" }}>No data yet</span>}
        </div>
      </div>
    </div>
  );
}
