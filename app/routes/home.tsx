import { MOCK_ACTIVE_NUMBER, WATERMARK_MESSAGE } from "~/data/mock-data";
import { StatusOverviewCard } from "~/blocks/home/status-overview-card";
import { QuickActionButtons } from "~/blocks/home/quick-action-buttons";
import { WatermarkMessageDisplay } from "~/blocks/home/watermark-message-display";
import { SessionInformationPanel } from "~/blocks/home/session-information-panel";
import styles from "./home.module.css";

const MOCK_SESSION = {
  sessionId: "sess_a1b2c3d4e5f6",
  ip: "192.168.1.45",
  createdAt: new Date(Date.now() - 1000 * 60 * 7),
};

export default function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Dashboard</h1>
          <p className={styles.pageSubtitle}>Manage your virtual numbers and OTP sessions</p>
        </div>
        <WatermarkMessageDisplay message={WATERMARK_MESSAGE} />
        <StatusOverviewCard activeNumber={MOCK_ACTIVE_NUMBER} />
        <QuickActionButtons isAdmin={false} />
        <SessionInformationPanel
          sessionId={MOCK_SESSION.sessionId}
          ip={MOCK_SESSION.ip}
          createdAt={MOCK_SESSION.createdAt}
        />
      </div>
    </main>
  );
}
