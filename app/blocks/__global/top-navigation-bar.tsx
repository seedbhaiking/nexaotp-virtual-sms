import { NavLink } from "react-router";
import {
  IconBolt,
  IconBell,
  IconUser,
  IconCircleFilled,
} from "@tabler/icons-react";
import styles from "./top-navigation-bar.module.css";

const SESSION_ID = "sess_a1b2c3d4";

export function TopNavigationBar() {
  return (
    <header className={styles.topNav}>
      <NavLink to="/" className={styles.logo}>
        <div className={styles.logoIcon}>
          <IconBolt size={16} stroke={2.5} />
        </div>
        <span className={styles.logoText}>SEED BHAI</span>
      </NavLink>

      <div className={styles.center}>
        <span className={styles.sessionBadge}>
          <IconCircleFilled size={8} className={styles.sessionDot} />
          {SESSION_ID}
        </span>
        <span className={styles.systemStatus}>
          <IconCircleFilled size={8} className={styles.onlineDot} />
          API Online
        </span>
      </div>

      <div className={styles.right}>
        <NavLink to="/notifications" className={styles.iconBtn} aria-label="Notifications">
          <IconBell size={16} />
          <span className={styles.notifDot} />
        </NavLink>
        <NavLink to="/profile" className={styles.userBtn} aria-label="Profile">
          <IconUser size={15} />
        </NavLink>
      </div>
    </header>
  );
}
