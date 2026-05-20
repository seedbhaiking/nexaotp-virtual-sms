import { useState } from "react";
import { IconPlus, IconEdit, IconTrash, IconCheck, IconX } from "@tabler/icons-react";
import { SERVICES } from "~/data/mock-data";
import type { Service } from "~/data/mock-data";
import styles from "./services-management.module.css";

export function ServicesManagement() {
  const [services, setServices] = useState<Service[]>(SERVICES);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const startEdit = (service: Service) => { setEditingId(service.id); setEditName(service.name); };
  const saveEdit = () => {
    if (!editName.trim()) return;
    setServices((prev) => prev.map((s) => s.id === editingId ? { ...s, name: editName.trim() } : s));
    setEditingId(null);
  };

  const addService = () => {
    if (!newName.trim()) return;
    const id = `s${Date.now()}`;
    setServices((prev) => [...prev, { id, name: newName.trim(), icon: '📦', status: 'enabled', totalOtps: 0 }]);
    setNewName("");
    setAdding(false);
  };

  const deleteService = (id: string) => { setServices((prev) => prev.filter((s) => s.id !== id)); setDeleteConfirm(null); };

  const toggleStatus = (id: string) => {
    setServices((prev) => prev.map((s) => s.id === id ? { ...s, status: s.status === 'enabled' ? 'disabled' : 'enabled' } : s));
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <h3 className={styles.title}>Services</h3>
        <button className={styles.addBtn} onClick={() => setAdding(true)}><IconPlus size={14} /> Add Service</button>
      </div>
      {adding && (
        <div className={styles.addRow}>
          <input className={styles.input} placeholder="Service name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <button className={styles.iconBtn} onClick={addService}><IconCheck size={16} /></button>
          <button className={styles.iconBtnDanger} onClick={() => setAdding(false)}><IconX size={16} /></button>
        </div>
      )}
      <div className={styles.table}>
        <div className={styles.thead}>
          <span>Name</span>
          <span>Status</span>
          <span>Total OTPs</span>
          <span>Actions</span>
        </div>
        {services.map((service) => (
          <div key={service.id} className={styles.row}>
            <div className={styles.cell}>
              {editingId === service.id ? (
                <input className={styles.input} value={editName} onChange={(e) => setEditName(e.target.value)} />
              ) : (
                <span>{service.icon} {service.name}</span>
              )}
            </div>
            <div className={styles.cell}>
              <button
                className={`${styles.statusBadge} ${service.status === 'enabled' ? styles.enabled : styles.disabled}`}
                onClick={() => toggleStatus(service.id)}
              >
                {service.status}
              </button>
            </div>
            <div className={styles.cell}>
              <span className={styles.mono}>{service.totalOtps.toLocaleString()}</span>
            </div>
            <div className={styles.actions}>
              {editingId === service.id ? (
                <><button className={styles.iconBtn} onClick={saveEdit}><IconCheck size={14} /></button>
                  <button className={styles.iconBtnDanger} onClick={() => setEditingId(null)}><IconX size={14} /></button></>
              ) : (
                <><button className={styles.iconBtn} onClick={() => startEdit(service)}><IconEdit size={14} /></button>
                  <button className={styles.iconBtnDanger} onClick={() => setDeleteConfirm(service.id)}><IconTrash size={14} /></button></>
              )}
            </div>
            {deleteConfirm === service.id && (
              <div className={styles.confirmRow}>
                <span>Delete {service.name}?</span>
                <button className={styles.iconBtnDanger} onClick={() => deleteService(service.id)}>Yes</button>
                <button className={styles.iconBtn} onClick={() => setDeleteConfirm(null)}>No</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
