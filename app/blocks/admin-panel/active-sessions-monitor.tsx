import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { ACTIVE_SESSIONS } from "~/data/mock-data";
import styles from "./active-sessions-monitor.module.css";

function formatTime(date: Date): string {
  return date.toLocaleTimeString();
}

export function ActiveSessionsMonitor() {
  const [query, setQuery] = useState("");

  const filtered = ACTIVE_SESSIONS.filter(
    (s) =>
      s.sessionId.toLowerCase().includes(query.toLowerCase()) ||
      s.ip.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <h3 className={styles.title}>Active Sessions <span className={styles.count}>({ACTIVE_SESSIONS.length})</span></h3>
        <div className={styles.searchWrapper}>
          <IconSearch size={14} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search by IP or session ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.table}>
        <div className={styles.thead}>
          <span>Session ID</span>
          <span>IP Address</span>
          <span>Created</span>
          <span>Allocated Number</span>
        </div>
        {filtered.map((session) => (
          <div key={session.id} className={styles.row}>
            <div className={styles.cell}>
              <span className={styles.mono}>{session.sessionId}</span>
            </div>
            <div className={styles.cell}>
              <span className={styles.mono}>{session.ip}</span>
            </div>
            <div className={styles.cell}>
              <span>{formatTime(session.createdAt)}</span>
            </div>
            <div className={styles.cell}>
              {session.allocatedNumber ? (
                <span className={styles.number}>{session.allocatedNumber}</span>
              ) : (
                <span className={styles.none}>None</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
