import { IconCircleFilled, IconUser } from "@tabler/icons-react";
import { ACTIVE_SESSIONS } from "../../data/mock-data";
import styles from "./active-sessions-monitor.module.css";

export function ActiveSessionsMonitor() {
  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Active Sessions</h2>
        <span className={styles.count}>{ACTIVE_SESSIONS.length} online</span>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Session ID</th>
              <th>IP Address</th>
              <th>Started</th>
              <th>Number</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ACTIVE_SESSIONS.map((session) => (
              <tr key={session.id}>
                <td>
                  <div className={styles.sessionCell}>
                    <div className={styles.sessionIcon}><IconUser size={12} /></div>
                    <span className={styles.mono}>{session.sessionId}</span>
                  </div>
                </td>
                <td className={styles.mono}>{session.ip}</td>
                <td className={styles.mono}>{session.createdAt.toLocaleTimeString()}</td>
                <td className={styles.mono}>
                  {session.allocatedNumber ?? <span className={styles.none}>None</span>}
                </td>
                <td>
                  <span className={styles.activeBadge}>
                    <IconCircleFilled size={8} />
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
