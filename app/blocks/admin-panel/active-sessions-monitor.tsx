import { ACTIVE_SESSIONS } from "~/data/mock-data";
import styles from "./active-sessions-monitor.module.css";

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}

export function ActiveSessionsMonitor() {
  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <span className={styles.toolbarTitle}>Active Sessions</span>
        <span className={styles.count}>{ACTIVE_SESSIONS.length} active</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>IP Address</th>
            <th>Session ID</th>
            <th>Allocated Number</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>
          {ACTIVE_SESSIONS.map((session) => (
            <tr key={session.id}>
              <td><span className={styles.ip}>{session.ip}</span></td>
              <td><span className={styles.sessionId}>{session.sessionId}</span></td>
              <td>
                {session.allocatedNumber ? (
                  <span className={styles.number}>{session.allocatedNumber}</span>
                ) : (
                  <span className={styles.noNumber}>No number</span>
                )}
              </td>
              <td><span className={styles.time}>{timeAgo(session.createdAt)}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
