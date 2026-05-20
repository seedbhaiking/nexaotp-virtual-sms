import { StatusOverviewCard } from "../blocks/home/status-overview-card";
import { QuickActionsSection } from "../blocks/home/quick-actions-section";
import { WatermarkMessageBlock } from "../blocks/home/watermark-message-block";
import { SessionInformation } from "../blocks/home/session-information";
import { MOCK_ACTIVE_NUMBER, WATERMARK_MESSAGE } from "../data/mock-data";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
        <p className={styles.pageSubtitle}>Seed Bhai — Manage your virtual numbers and OTP activity</p>
      </div>

      <WatermarkMessageBlock message={WATERMARK_MESSAGE} />

      <div className={styles.mainGrid}>
        <div className={styles.mainCol}>
          <StatusOverviewCard activeNumber={MOCK_ACTIVE_NUMBER} />
          <QuickActionsSection />
        </div>
        <div className={styles.sideCol}>
          <SessionInformation />
        </div>
      </div>
    </div>
  );
}
