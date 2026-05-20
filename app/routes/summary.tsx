import { IconChartBar, IconArrowUp, IconArrowDown } from "@tabler/icons-react";
import { SUMMARY_STATS } from "~/data/mock-data";
import styles from "./summary.module.css";

export default function SummaryPage() {
  const totalOtps = SUMMARY_STATS.reduce((s, d) => s + d.otps, 0);
  const totalSuccess = SUMMARY_STATS.reduce((s, d) => s + d.success, 0);
  const totalFailed = SUMMARY_STATS.reduce((s, d) => s + d.failed, 0);
  const avgRate = ((totalSuccess / totalOtps) * 100).toFixed(1);
  const maxOtps = Math.max(...SUMMARY_STATS.map((d) => d.otps));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconChartBar size={24} />
        </div>
        <div>
          <h1 className={styles.title}>Summary</h1>
          <p className={styles.subtitle}>7-day performance overview</p>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Total OTPs</div>
          <div className={styles.statValue}>{totalOtps}</div>
          <div className={styles.statTrend}>
            <IconArrowUp size={12} />
            <span>This week</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Successful</div>
          <div className={`${styles.statValue} ${styles.success}`}>{totalSuccess}</div>
          <div className={styles.statTrend}>
            <IconArrowUp size={12} className={styles.trendUp} />
            <span>{avgRate}% rate</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Failed</div>
          <div className={`${styles.statValue} ${styles.danger}`}>{totalFailed}</div>
          <div className={styles.statTrend}>
            <IconArrowDown size={12} className={styles.trendDown} />
            <span>Low failure</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statLabel}>Success Rate</div>
          <div className={`${styles.statValue} ${styles.accent}`}>{avgRate}%</div>
          <div className={styles.statTrend}>
            <IconArrowUp size={12} className={styles.trendUp} />
            <span>Trending up</span>
          </div>
        </div>
      </div>

      <div className={styles.chartCard}>
        <div className={styles.chartTitle}>Daily OTP Volume</div>
        <div className={styles.chart}>
          {SUMMARY_STATS.map((day) => (
            <div key={day.date} className={styles.barGroup}>
              <div className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{ height: `${(day.otps / maxOtps) * 100}%` }}
                  title={`${day.otps} OTPs`}
                >
                  <div
                    className={styles.barSuccess}
                    style={{ height: `${(day.success / day.otps) * 100}%` }}
                  />
                </div>
              </div>
              <div className={styles.barLabel}>
                {new Date(day.date).toLocaleDateString('en', { weekday: 'short' })}
              </div>
              <div className={styles.barOtps}>{day.otps}</div>
            </div>
          ))}
        </div>
        <div className={styles.chartLegend}>
          <span className={styles.legendItem}>
            <span className={styles.legendDotSuccess} />Success
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDotFail} />Failed
          </span>
        </div>
      </div>

      <div className={styles.tableCard}>
        <div className={styles.tableTitle}>Daily Breakdown</div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.th}>Date</th>
              <th className={styles.th}>Total</th>
              <th className={styles.th}>Success</th>
              <th className={styles.th}>Failed</th>
              <th className={styles.th}>Rate</th>
            </tr>
          </thead>
          <tbody>
            {SUMMARY_STATS.slice().reverse().map((day) => (
              <tr key={day.date} className={styles.tr}>
                <td className={styles.td}>{new Date(day.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</td>
                <td className={styles.td}><span className={styles.mono}>{day.otps}</span></td>
                <td className={styles.td}><span className={styles.successText}>{day.success}</span></td>
                <td className={styles.td}><span className={styles.failText}>{day.failed}</span></td>
                <td className={styles.td}>
                  <span className={styles.rate}>{((day.success / day.otps) * 100).toFixed(0)}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
