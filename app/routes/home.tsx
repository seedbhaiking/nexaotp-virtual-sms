import { SidebarNav } from "~/components/sidebar-nav/sidebar-nav";
import { StatusOverview } from "~/blocks/home/status-overview";
import { QuickActions } from "~/blocks/home/quick-actions";
import { WatermarkMessage } from "~/blocks/home/watermark-message";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <SidebarNav className={styles.sidebar} />
      <main className={styles.main}>
        <div>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.sectionTitle}>Your session overview</p>
        </div>
        <StatusOverview />
        <div>
          <p className={styles.sectionTitle}>Quick Actions</p>
          <QuickActions />
        </div>
        <WatermarkMessage />
      </main>
    </div>
  );
}
