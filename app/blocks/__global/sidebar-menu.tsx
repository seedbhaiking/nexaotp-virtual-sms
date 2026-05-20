import { NavLink } from "react-router";
import {
  IconLayoutDashboard,
  IconPhone,
  IconMessages,
  IconShieldCheck,
  IconBolt,
  IconTrophy,
  IconFlame,
  IconChartBar,
  IconHeadset,
  IconKey,
  IconUser,
  IconBell,
} from "@tabler/icons-react";
import styles from "./sidebar-menu.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: IconLayoutDashboard, end: true },
  { to: "/get-number/1", label: "Get Number 1", icon: IconPhone, end: false },
  { to: "/get-number/2", label: "Get Number 2", icon: IconPhone, end: false },
  { to: "/get-number/3", label: "Get Number 3", icon: IconPhone, end: false },
  { to: "/console/1", label: "Console 1", icon: IconMessages, end: false },
  { to: "/console/2", label: "Console 2", icon: IconMessages, end: false },
  { to: "/console/3", label: "Console 3", icon: IconMessages, end: false },
  { to: "/top-users", label: "Top Users", icon: IconTrophy, end: false },
  { to: "/daily-mission", label: "Daily Mission", icon: IconFlame, end: false },
  { to: "/summary", label: "Summary", icon: IconChartBar, end: false },
  { to: "/support", label: "Support", icon: IconHeadset, end: false },
  { to: "/api-access", label: "API Access", icon: IconKey, end: false },
  { to: "/profile", label: "Profile", icon: IconUser, end: false },
  { to: "/notifications", label: "Notifications", icon: IconBell, end: false },
];

export function SidebarMenu() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoArea}>
        <div className={styles.logoIcon}>
          <IconBolt size={20} stroke={2.5} />
        </div>
        <div>
          <div className={styles.logoName}>Seed Bhai</div>
          <div className={styles.logoSub}>Virtual SMS</div>
        </div>
      </div>

      <div className={styles.userBadge}>
        <div className={styles.userAvatar}>SB</div>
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
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
