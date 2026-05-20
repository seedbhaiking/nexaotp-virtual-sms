import { SidebarNav } from '~/components/sidebar-nav/sidebar-nav';
import styles from './sidebar-navigation.module.css';

interface SidebarNavigationProps {
  className?: string;
}

export function SidebarNavigation({ className }: SidebarNavigationProps) {
  return <SidebarNav className={`${styles.sidebar} ${className ?? ''}`} />;
}
