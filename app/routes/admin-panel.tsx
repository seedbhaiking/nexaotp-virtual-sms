import { useState } from "react";
import { AdminAuthentication } from "../blocks/admin-panel/admin-authentication";
import { AnalyticsDashboard } from "../blocks/admin-panel/analytics-dashboard";
import { ServicesManagement } from "../blocks/admin-panel/services-management";
import { CountriesManagement } from "../blocks/admin-panel/countries-management";
import { RangesManagement } from "../blocks/admin-panel/ranges-management";
import { SystemSettings } from "../blocks/admin-panel/system-settings";
import { ActiveSessionsMonitor } from "../blocks/admin-panel/active-sessions-monitor";
import { DataMaintenance } from "../blocks/admin-panel/data-maintenance";
import styles from "./admin-panel.module.css";

const TABS = [
  { id: "analytics", label: "Analytics" },
  { id: "services", label: "Services" },
  { id: "countries", label: "Countries" },
  { id: "ranges", label: "Ranges" },
  { id: "settings", label: "Settings" },
  { id: "sessions", label: "Sessions" },
  { id: "maintenance", label: "Maintenance" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function AdminPanelPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("analytics");

  if (!isAuthenticated) {
    return <AdminAuthentication onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Admin Panel</h1>
        <p className={styles.pageSubtitle}>System management and configuration</p>
        <button className={styles.logoutBtn} onClick={() => setIsAuthenticated(false)}>
          Lock Panel
        </button>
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

      <div className={styles.tabContent}>
        {activeTab === "analytics" && <AnalyticsDashboard />}
        {activeTab === "services" && <ServicesManagement />}
        {activeTab === "countries" && <CountriesManagement />}
        {activeTab === "ranges" && <RangesManagement />}
        {activeTab === "settings" && <SystemSettings />}
        {activeTab === "sessions" && <ActiveSessionsMonitor />}
        {activeTab === "maintenance" && <DataMaintenance />}
      </div>
    </div>
  );
}
