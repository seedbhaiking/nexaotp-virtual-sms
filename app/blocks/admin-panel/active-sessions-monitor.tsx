import { ACTIVE_SESSIONS } from '~/data/mock-data';
import styles from './active-sessions-monitor.module.css';

interface ActiveSessionsMonitorProps {
  className?: string;
}

function formatDate(date: Date): string {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ActiveSessionsMonitor({ className }: ActiveSessionsMonitorProps) {
  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Active Sessions</h3>
        <span className={styles.count}>{ACTIVE_SESSIONS.length} sessions</span>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>IP Address</th>
            <th className={styles.th}>Session ID</th>
            <th className={styles.th}>Created</th>
            <th className={styles.th}>Allocated Number</th>
          </tr>
        </thead>
        <tbody>
          {ACTIVE_SESSIONS.map((session) => (
            <tr key={session.id} className={styles.tr}>
              <td className={styles.td}><span className={styles.ip}>{session.ip}</span></td>
              <td className={styles.td}><span className={styles.sessionId}>{session.sessionId}</span></td>
              <td className={styles.td}>{formatDate(session.createdAt)}</td>
              <td className={styles.td}>
                {session.allocatedNumber ? (
                  <span className={styles.numberBadge}>{session.allocatedNumber}</span>
                ) : (
                  <span className={styles.none}>None</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
