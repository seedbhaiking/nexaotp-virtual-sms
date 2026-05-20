import { useState } from "react";
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import { SERVICES, type Service } from "~/data/mock-data";
import styles from "./service-management.module.css";

export function ServiceManagement() {
  const [services, setServices] = useState<Service[]>(SERVICES);

  const toggleStatus = (id: string) => {
    setServices((prev) =>
      prev.map((s) => s.id === id ? { ...s, status: s.status === "enabled" ? "disabled" : "enabled" } : s)
    );
  };

  const deleteService = (id: string) => {
    if (confirm("Delete this service?")) {
      setServices((prev) => prev.filter((s) => s.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <span className={styles.toolbarTitle}>Services</span>
        <button className={styles.addBtn} type="button">
          <IconPlus size={14} /> Add Service
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Icon</th>
            <th>Name</th>
            <th>Status</th>
            <th>Total OTPs</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td><span className={styles.icon}>{s.icon}</span></td>
              <td><span className={styles.name}>{s.name}</span></td>
              <td>
                <button
                  className={`${styles.statusBadge} ${styles[s.status]}`}
                  onClick={() => toggleStatus(s.id)}
                  type="button"
                >
                  {s.status}
                </button>
              </td>
              <td>{s.totalOtps.toLocaleString()}</td>
              <td>
                <div className={styles.actions}>
                  <button className={styles.actionBtn} type="button" title="Edit"><IconEdit size={14} /></button>
                  <button className={`${styles.actionBtn} ${styles.delete}`} type="button" title="Delete" onClick={() => deleteService(s.id)}><IconTrash size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
