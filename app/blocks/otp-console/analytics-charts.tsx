import styles from "./analytics-charts.module.css";

interface ChartData {
  label: string;
  value: number;
  color?: string;
}

interface AnalyticsChartsProps {
  serviceData: ChartData[];
  countryData: ChartData[];
}

const SERVICE_COLORS = ["#7c3aed", "#3b82f6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444"];
const COUNTRY_COLORS = ["#7c3aed", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];

function BarChart({ data, colors }: { data: ChartData[]; colors: string[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={styles.chart}>
      {data.map((item, i) => (
        <div key={item.label} className={styles.bar}>
          <div className={styles.barTrack}>
            <div
              className={styles.barFill}
              style={{ height: `${(item.value / max) * 100}%`, background: colors[i % colors.length] }}
            />
          </div>
          <span className={styles.barLabel}>{item.label}</span>
          <span className={styles.barValue}>{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export function AnalyticsCharts({ serviceData, countryData }: AnalyticsChartsProps) {
  return (
    <div className={styles.grid}>
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <span className={styles.chartTitle}>Service / Platform</span>
          <span className={styles.liveBadge}>LIVE</span>
        </div>
        <BarChart data={serviceData} colors={SERVICE_COLORS} />
      </div>
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <span className={styles.chartTitle}>Country</span>
          <span className={styles.liveBadge}>LIVE</span>
        </div>
        <BarChart data={countryData} colors={COUNTRY_COLORS} />
      </div>
    </div>
  );
}
