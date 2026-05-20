import styles from './home.module.css';
import { SidebarNavigation } from '~/blocks/home/sidebar-navigation';
import { StatusOverviewCard } from '~/blocks/home/status-overview-card';
import { QuickActionsSection } from '~/blocks/home/quick-actions-section';
import { WatermarkMessageDisplay } from '~/blocks/home/watermark-message-display';

export default function Home() {
  return (
    <div className={styles.page}>
      <SidebarNavigation />
      <main className={styles.main}>
        <h1 className={styles.heading}>Dashboard</h1>
        <p className={styles.subheading}>Manage your virtual numbers and OTP sessions</p>
        <div className={styles.grid}>
          <WatermarkMessageDisplay />
          <StatusOverviewCard />
          <QuickActionsSection />
        </div>
      </main>
    </div>
  );
}
