import { useState } from "react";
import { AdminAuthentication } from "~/blocks/admin-panel/admin-authentication";
import { AnalyticsDashboard } from "~/blocks/admin-panel/analytics-dashboard";
import { ServicesManagement } from "~/blocks/admin-panel/services-management";
import { CountriesManagement } from "~/blocks/admin-panel/countries-management";
import { NumberRangesManagement } from "~/blocks/admin-panel/number-ranges-management";
import { SystemSettings } from "~/blocks/admin-panel/system-settings";
import { ActiveSessionsMonitor } from "~/blocks/admin-panel/active-sessions-monitor";
import styles from "./admin-panel.module.css";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "countries", label: "Countries" },
  { id: "ranges", label: "Ranges" },
  { id: "sessions", label: "Sessions" },
  { id: "settings", label: "Settings" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function AdminPanelPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  if (!authenticated) {
    return <AdminAuthentication onAuthenticated={() => setAuthenticated(true)} />;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Admin Panel</h1>
          <p className={styles.pageSubtitle}>Platform management and system monitoring</p>
        </div>
        <div className={styles.tabs}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className={styles.content}>
          {activeTab === "overview" && <AnalyticsDashboard />}
          {activeTab === "services" && <ServicesManagement />}
          {activeTab === "countries" && <CountriesManagement />}
          {activeTab === "ranges" && <NumberRangesManagement />}
          {activeTab === "sessions" && <ActiveSessionsMonitor />}
          {activeTab === "settings" && <SystemSettings />}
        </div>
      </div>
    </main>
  );
}
