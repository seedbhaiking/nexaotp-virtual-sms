import { IconChartBar } from "@tabler/icons-react";
import { OTP_MESSAGES } from "../../data/mock-data";
import styles from "./analytics-charts.module.css";

function countBy<T>(items: T[], key: keyof T): Record<string, number> {
  return items.reduce<Record<string, number>>((acc, item) => {
    const k = String(item[key]);
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});
}

const BAR_COLORS = ["#7c3aed", "#3b82f6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];

function BarChart({ data, title }: { data: Record<string, number>; title: string }) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
  const max = Math.max(...entries.map(([, v]) => v), 1);

  return (
    <div className={styles.chart}>
      <div className={styles.chartHeader}>
        <IconChartBar size={14} />
        <span className={styles.chartTitle}>{title}</span>
        <span className={styles.liveBadge}>LIVE</span>
      </div>
      <div className={styles.bars}>
        {entries.map(([label, value], i) => (
          <div key={label} className={styles.barItem}>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{
                  height: `${(value / max) * 100}%`,
                  background: BAR_COLORS[i % BAR_COLORS.length],
                }}
              />
            </div>
            <span className={styles.barLabel}>{label}</span>
            <span className={styles.barValue}>{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AnalyticsCharts() {
  const byService = countBy(OTP_MESSAGES, "service");
  const byCountry = countBy(OTP_MESSAGES, "country");

  return (
    <div className={styles.wrapper}>
      <BarChart data={byService} title="Service / Platform" />
      <BarChart data={byCountry} title="Country" />
    </div>
  );
}
