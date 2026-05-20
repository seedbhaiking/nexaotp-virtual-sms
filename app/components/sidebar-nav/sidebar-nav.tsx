import { NavLink } from 'react-router';
import {
  IconLayoutDashboard,
  IconPhone,
  IconMessages,
  IconShield,
} from '@tabler/icons-react';
import styles from './sidebar-nav.module.css';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: <IconLayoutDashboard size={18} /> },
  { to: '/get-number', label: 'Get Number', icon: <IconPhone size={18} /> },
  { to: '/console', label: 'OTP Console', icon: <IconMessages size={18} /> },
  { to: '/admin', label: 'Admin Panel', icon: <IconShield size={18} /> },
];

interface SidebarNavProps {
  className?: string;
}

export function SidebarNav({ className }: SidebarNavProps) {
  return (
    <aside className={`${styles.sidebar} ${className ?? ''}`}>
      <div className={styles.section}>
        <p className={styles.sectionLabel}>Menu</p>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.active : ''}`
            }
          >
            <span className={styles.icon}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
