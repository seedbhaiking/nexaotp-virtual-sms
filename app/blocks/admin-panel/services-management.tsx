import { useState } from "react";
import { IconPlus, IconPencil, IconTrash, IconCircleFilled } from "@tabler/icons-react";
import type { Service } from "../../data/mock-data";
import { SERVICES as INITIAL_SERVICES } from "../../data/mock-data";
import styles from "./services-management.module.css";

export function ServicesManagement() {
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [newName, setNewName] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const handleAddService = () => {
    if (!newName.trim()) return;
    const svc: Service = {
      id: `s${Date.now()}`,
      name: newName.trim(),
      icon: "📱",
      status: "enabled",
      totalOtps: 0,
    };
    setServices((prev) => [...prev, svc]);
    setNewName("");
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this service?")) {
      setServices((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const handleSaveEdit = (id: string) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, name: editName } : s)));
    setEditId(null);
  };

  const handleToggle = (id: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === "enabled" ? "disabled" : "enabled" } : s))
    );
  };

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>Services Management</h2>
        <button className={styles.addBtn} onClick={() => setShowAdd((v) => !v)}>
          <IconPlus size={15} />
          Add Service
        </button>
      </div>

      {showAdd && (
        <div className={styles.addRow}>
          <input
            className={styles.input}
            placeholder="Service name (e.g. Instagram)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddService()}
          />
          <button className={styles.saveBtn} onClick={handleAddService}>Save</button>
          <button className={styles.cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Service</th>
              <th>Status</th>
              <th>Total OTPs</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {services.map((svc) => (
              <tr key={svc.id}>
                <td>
                  {editId === svc.id ? (
                    <input
                      className={styles.input}
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSaveEdit(svc.id)}
                      autoFocus
                    />
                  ) : (
                    <span className={styles.serviceName}>{svc.icon} {svc.name}</span>
                  )}
                </td>
                <td>
                  <button
                    className={`${styles.statusBadge} ${svc.status === "enabled" ? styles.enabled : styles.disabled}`}
                    onClick={() => handleToggle(svc.id)}
                  >
                    <IconCircleFilled size={8} />
                    {svc.status}
                  </button>
                </td>
                <td className={styles.mono}>{svc.totalOtps.toLocaleString()}</td>
                <td>
                  <div className={styles.actions}>
                    {editId === svc.id ? (
                      <>
                        <button className={styles.saveBtn} onClick={() => handleSaveEdit(svc.id)}>Save</button>
                        <button className={styles.cancelBtn} onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button
                          className={styles.actionBtn}
                          onClick={() => { setEditId(svc.id); setEditName(svc.name); }}
                          aria-label="Edit"
                        >
                          <IconPencil size={14} />
                        </button>
                        <button
                          className={`${styles.actionBtn} ${styles.danger}`}
                          onClick={() => handleDelete(svc.id)}
                          aria-label="Delete"
                        >
                          <IconTrash size={14} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
