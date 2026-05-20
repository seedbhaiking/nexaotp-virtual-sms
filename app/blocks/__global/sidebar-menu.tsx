import { NavLink } from "react-router";
import {
  IconLayoutDashboard,
  IconPhone,
  IconMessages,
  IconShieldCheck,
  IconBolt,
} from "@tabler/icons-react";
import styles from "./sidebar-menu.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: IconLayoutDashboard, end: true },
  { to: "/get-number", label: "Get Number", icon: IconPhone, end: false },
  { to: "/console", label: "OTP Console", icon: IconMessages, end: false },
  { to: "/admin", label: "Admin Panel", icon: IconShieldCheck, end: false },
];

export function SidebarMenu() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoArea}>
        <div className={styles.logoIcon}>
          <IconBolt size={20} stroke={2.5} />
        </div>
        <div>
          <div className={styles.logoName}>NexaOTP</div>
          <div className={styles.logoSub}>Virtual SMS</div>
        </div>
      </div>

      <div className={styles.userBadge}>
        <span className={styles.userRole}>USER</span>
      </div>

      <div className={styles.menuLabel}>MENU</div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ""}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
