import { useState } from "react";
import { SidebarNav } from "~/components/sidebar-nav/sidebar-nav";
import { AdminAuthentication } from "~/blocks/admin-panel/admin-authentication";
import { AnalyticsDashboard } from "~/blocks/admin-panel/analytics-dashboard";
import { ServiceManagement } from "~/blocks/admin-panel/service-management";
import { CountryManagement } from "~/blocks/admin-panel/country-management";
import { RangeManagement } from "~/blocks/admin-panel/range-management";
import { SystemSettings } from "~/blocks/admin-panel/system-settings";
import { ActiveSessionsMonitor } from "~/blocks/admin-panel/active-sessions-monitor";
import {
  IconChartBar,
  IconDeviceMobile,
  IconWorld,
  IconHash,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import styles from "./admin-panel.module.css";

const TABS = [
  { id: "analytics", label: "Analytics", icon: <IconChartBar size={15} /> },
  { id: "services", label: "Services", icon: <IconDeviceMobile size={15} /> },
  { id: "countries", label: "Countries", icon: <IconWorld size={15} /> },
  { id: "ranges", label: "Ranges", icon: <IconHash size={15} /> },
  { id: "sessions", label: "Sessions", icon: <IconUsers size={15} /> },
  { id: "settings", label: "Settings", icon: <IconSettings size={15} /> },
] as const;

type TabId = typeof TABS[number]["id"];

export default function AdminPanelPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("analytics");

  if (!authenticated) {
    return (
      <div className={styles.page}>
        <SidebarNav />
        <main className={styles.main}>
          <AdminAuthentication onAuthenticated={() => setAuthenticated(true)} />
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <SidebarNav />
      <main className={styles.main}>
        <h1 className={styles.pageTitle}>Admin Panel</h1>
        <div className={styles.tabs}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ""}`}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
        {activeTab === "analytics" && <AnalyticsDashboard />}
        {activeTab === "services" && <ServiceManagement />}
        {activeTab === "countries" && <CountryManagement />}
        {activeTab === "ranges" && <RangeManagement />}
        {activeTab === "sessions" && <ActiveSessionsMonitor />}
        {activeTab === "settings" && <SystemSettings />}
      </main>
    </div>
  );
}
