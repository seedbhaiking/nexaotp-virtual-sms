import { NavLink } from "react-router";
import {
  IconBolt,
  IconBell,
  IconUser,
  IconCircleFilled,
  IconWallet,
} from "@tabler/icons-react";
import styles from "./top-navigation-bar.module.css";

const SESSION_ID = "sess_a1b2c3d4";

export function TopNavigationBar() {
  return (
    <header className={styles.topNav}>
      <NavLink to="/" className={styles.logo}>
        <div className={styles.logoIcon}>
          <IconBolt size={18} stroke={2.5} />
        </div>
        <span className={styles.logoText}>NEXAOTP</span>
      </NavLink>

      <div className={styles.center}>
        <span className={styles.sessionBadge}>
          <IconCircleFilled size={8} className={styles.sessionDot} />
          Session: {SESSION_ID}
        </span>
      </div>

      <div className={styles.right}>
        <div className={styles.balance}>
          <IconWallet size={14} />
          <span className={styles.balanceLabel}>Balance:</span>
          <span className={styles.balanceValue}>$3.20</span>
          <IconCircleFilled size={8} className={styles.onlineDot} />
        </div>
        <button className={styles.iconBtn} aria-label="Notifications">
          <IconBell size={18} />
        </button>
        <NavLink to="/admin" className={styles.userBtn} aria-label="User menu">
          <IconUser size={16} />
        </NavLink>
      </div>
    </header>
  );
}
