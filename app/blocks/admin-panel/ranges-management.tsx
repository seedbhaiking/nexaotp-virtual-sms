import { useState } from "react";
import { IconPlus, IconPencil, IconTrash } from "@tabler/icons-react";
import type { NumberRange } from "../../data/mock-data";
import { NUMBER_RANGES as INITIAL_RANGES } from "../../data/mock-data";
import styles from "./ranges-management.module.css";

export function RangesManagement() {
  const [ranges, setRanges] = useState<NumberRange[]>(INITIAL_RANGES);
  const [editId, setEditId] = useState<string | null>(null);
  const [editPrefix, setEditPrefix] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newPrefix, setNewPrefix] = useState("");
  const [newService, setNewService] = useState("");

  const handleAdd = () => {
    if (!newPrefix.trim() || !newService.trim()) return;
    const range: NumberRange = {
      id: `r${Date.now()}`,
      prefix: newPrefix.trim(),
      serviceId: `s_custom`,
      serviceName: newService.trim(),
      totalOtps: 0,
    };
    setRanges((prev) => [...prev, range]);
    setNewPrefix(""); setNewService("");
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this range?")) {
      setRanges((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const handleSaveEdit = (id: string) => {
    setRanges((prev) => prev.map((r) => (r.id === id ? { ...r, prefix: editPrefix } : r)));
    setEditId(null);
  };

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>Number Ranges Management</h2>
        <button className={styles.addBtn} onClick={() => setShowAdd((v) => !v)}>
          <IconPlus size={15} />
          Add Range
        </button>
      </div>

      {showAdd && (
        <div className={styles.addRow}>
          <input className={styles.input} placeholder="Prefix (e.g. 992988XXX)" value={newPrefix} onChange={(e) => setNewPrefix(e.target.value)} />
          <input className={styles.input} placeholder="Service name" value={newService} onChange={(e) => setNewService(e.target.value)} />
          <button className={styles.saveBtn} onClick={handleAdd}>Save</button>
          <button className={styles.cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Prefix</th>
              <th>Service</th>
              <th>Total OTPs</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ranges.map((r) => (
              <tr key={r.id}>
                <td className={styles.mono}>
                  {editId === r.id ? (
                    <input className={styles.input} value={editPrefix} onChange={(e) => setEditPrefix(e.target.value)} autoFocus onKeyDown={(e) => e.key === "Enter" && handleSaveEdit(r.id)} />
                  ) : (
                    r.prefix
                  )}
                </td>
                <td>{r.serviceName}</td>
                <td className={styles.mono}>{r.totalOtps.toLocaleString()}</td>
                <td>
                  <div className={styles.actions}>
                    {editId === r.id ? (
                      <>
                        <button className={styles.saveBtn} onClick={() => handleSaveEdit(r.id)}>Save</button>
                        <button className={styles.cancelBtn} onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className={styles.actionBtn} onClick={() => { setEditId(r.id); setEditPrefix(r.prefix); }} aria-label="Edit"><IconPencil size={14} /></button>
                        <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(r.id)} aria-label="Delete"><IconTrash size={14} /></button>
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
