import { Link } from "react-router";
import { IconPhone, IconApps, IconGlobe, IconClock } from "@tabler/icons-react";
import type { ActiveNumber } from "~/data/mock-data";
import styles from "./console-header.module.css";

interface ConsoleHeaderProps {
  activeNumber: ActiveNumber | null;
}

export function ConsoleHeader({ activeNumber }: ConsoleHeaderProps) {
  if (!activeNumber) {
    return (
      <div className={styles.noNumber}>
        <p className={styles.noNumberTitle}>No number allocated</p>
        <p className={styles.noNumberDesc}>Get a number to start receiving OTPs</p>
        <Link to="/get-number" className={styles.getNumberBtn}>
          <IconPhone size={16} /> Get a Number
        </Link>
      </div>
    );
  }

  const remaining = Math.max(0, activeNumber.expiresAt.getTime() - Date.now());
  const mins = Math.floor(remaining / 60000);

  return (
    <div className={styles.header}>
      <div className={styles.numberRow}>
        <span className={styles.liveDot} />
        <span className={styles.number}>{activeNumber.number}</span>
      </div>
      <div className={styles.meta}>
        <span className={styles.metaItem}><IconApps size={13} /> {activeNumber.service}</span>
        <span className={styles.metaItem}><IconGlobe size={13} /> {activeNumber.countryFlag} {activeNumber.country}</span>
        <span className={styles.metaItem}><IconClock size={13} /> {mins}m left</span>
      </div>
    </div>
  );
}
