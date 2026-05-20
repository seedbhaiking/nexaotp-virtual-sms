import { useState } from 'react';
import styles from './admin-panel.module.css';
import { SidebarNav } from '~/components/sidebar-nav/sidebar-nav';
import { AdminAuthentication } from '~/blocks/admin-panel/admin-authentication';
import { AnalyticsDashboard } from '~/blocks/admin-panel/analytics-dashboard';
import { ServiceManagement } from '~/blocks/admin-panel/service-management';
import { CountryManagement } from '~/blocks/admin-panel/country-management';
import { RangeManagement } from '~/blocks/admin-panel/range-management';
import { SystemSettings } from '~/blocks/admin-panel/system-settings';
import { ActiveSessionsMonitor } from '~/blocks/admin-panel/active-sessions-monitor';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'countries', label: 'Countries' },
  { id: 'ranges', label: 'Ranges' },
  { id: 'sessions', label: 'Sessions' },
  { id: 'settings', label: 'Settings' },
];

export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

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
        <h1 className={styles.heading}>Admin Panel</h1>
        <p className={styles.subheading}>System administration and monitoring dashboard</p>

        <div className={styles.tabs}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && <AnalyticsDashboard />}
        {activeTab === 'services' && <ServiceManagement />}
        {activeTab === 'countries' && <CountryManagement />}
        {activeTab === 'ranges' && <RangeManagement />}
        {activeTab === 'sessions' && <ActiveSessionsMonitor />}
        {activeTab === 'settings' && <SystemSettings />}
      </main>
    </div>
  );
}
