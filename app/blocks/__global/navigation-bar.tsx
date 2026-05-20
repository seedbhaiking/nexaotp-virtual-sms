import { NavLink } from "react-router";
import {
  IconBolt,
  IconLayoutDashboard,
  IconPhone,
  IconMessages,
  IconShield,
  IconCurrencyDollar,
} from "@tabler/icons-react";
import styles from "./navigation-bar.module.css";

const NAV_LINKS = [
  { to: "/", label: "Dashboard", icon: <IconLayoutDashboard size={16} />, end: true },
  { to: "/get-number", label: "Get Number", icon: <IconPhone size={16} />, end: false },
  { to: "/console", label: "OTP Console", icon: <IconMessages size={16} />, end: false },
  { to: "/admin", label: "Admin", icon: <IconShield size={16} />, end: false },
];

export function NavigationBar() {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/" className={styles.logo}>
        <div className={styles.logoIcon}>
          <IconBolt size={18} />
        </div>
        <span className={styles.logoName}>NexaOTP</span>
      </NavLink>

      <div className={styles.navLinks}>
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </div>

      <div className={styles.right}>
        <div className={styles.balanceBadge}>
          <IconCurrencyDollar size={14} />
          <span>Balance:</span>
          <span className={styles.balanceAmount}>$3.20</span>
          <span className={styles.statusDot} />
        </div>
        <button className={styles.userBtn} aria-label="User menu">
          U
        </button>
      </div>
    </nav>
  );
}
