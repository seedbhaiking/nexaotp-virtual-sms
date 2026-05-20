import { useState } from 'react';
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-react';
import { SERVICES } from '~/data/mock-data';
import type { Service } from '~/data/mock-data';
import styles from './service-management.module.css';

interface ServiceManagementProps {
  className?: string;
}

export function ServiceManagement({ className }: ServiceManagementProps) {
  const [services, setServices] = useState<Service[]>(SERVICES);

  const handleDelete = (id: string) => setServices((prev) => prev.filter((s) => s.id !== id));
  const handleToggle = (id: string) =>
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === 'enabled' ? 'disabled' : 'enabled' } : s))
    );

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Service Management</h3>
        <button className={styles.addBtn}>
          <IconPlus size={14} /> Add Service
        </button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Service</th>
            <th className={styles.th}>Status</th>
            <th className={styles.th}>Total OTPs</th>
            <th className={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service.id} className={styles.tr}>
              <td className={styles.td}>{service.icon} {service.name}</td>
              <td className={styles.td}>
                <span className={`${styles.statusBadge} ${styles[service.status]}`}>{service.status}</span>
              </td>
              <td className={styles.td}>{service.totalOtps.toLocaleString()}</td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  <button className={styles.iconBtn} onClick={() => handleToggle(service.id)} title="Toggle status">
                    <IconEdit size={13} />
                  </button>
                  <button className={`${styles.iconBtn} ${styles.delete}`} onClick={() => handleDelete(service.id)} title="Delete">
                    <IconTrash size={13} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
