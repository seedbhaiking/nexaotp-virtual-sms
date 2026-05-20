import styles from './analytics-charts.module.css';

const SERVICE_DATA = [
  { label: 'Facebook', value: 1126, color: '#3b82f6' },
  { label: 'Instagram', value: 964, color: '#a855f7' },
  { label: 'Telegram', value: 802, color: '#06b6d4' },
  { label: 'WhatsApp', value: 568, color: '#10b981' },
  { label: 'Google', value: 476, color: '#f59e0b' },
  { label: 'Discord', value: 284, color: '#ef4444' },
];

const COUNTRY_DATA = [
  { label: 'Tajikistan', value: 7770, color: '#7c3aed' },
  { label: 'Ivory Coast', value: 6660, color: '#3b82f6' },
  { label: 'Togo', value: 5950, color: '#06b6d4' },
  { label: 'Tanzania', value: 4440, color: '#10b981' },
  { label: 'Guinea', value: 3300, color: '#f59e0b' },
  { label: 'Central Africa', value: 2220, color: '#ef4444' },
];

function BarChart({ data, title }: { data: { label: string; value: number; color: string }[]; title: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className={styles.chart}>
      <div className={styles.chartHeader}>
        <span className={styles.chartTitle}>{title}</span>
        <span className={styles.liveBadge}>
          <span className={styles.liveDot} /> LIVE
        </span>
      </div>
      <div className={styles.bars}>
        {data.map((item) => (
          <div key={item.label} className={styles.barGroup}>
            <span className={styles.barValue}>{item.value.toLocaleString()}</span>
            <div
              className={styles.bar}
              style={{
                height: `${(item.value / max) * 90}px`,
                background: item.color,
              }}
            />
            <span className={styles.barLabel}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface AnalyticsChartsProps {
  className?: string;
}

export function AnalyticsCharts({ className }: AnalyticsChartsProps) {
  return (
    <div className={`${styles.chartsRow} ${className ?? ''}`}>
      <BarChart data={SERVICE_DATA} title="📊 Service / Platform" />
      <BarChart data={COUNTRY_DATA} title="🌍 Country" />
    </div>
  );
}
