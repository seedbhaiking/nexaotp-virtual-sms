import { useState } from "react";
import { IconPlus, IconPencil, IconTrash } from "@tabler/icons-react";
import type { Country } from "../../data/mock-data";
import { COUNTRIES as INITIAL_COUNTRIES } from "../../data/mock-data";
import styles from "./countries-management.module.css";

export function CountriesManagement() {
  const [countries, setCountries] = useState<Country[]>(INITIAL_COUNTRIES);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("");
  const [newFlag, setNewFlag] = useState("");

  const handleAdd = () => {
    if (!newName.trim() || !newCode.trim()) return;
    const country: Country = {
      id: `c${Date.now()}`,
      name: newName.trim(),
      code: newCode.trim().toUpperCase(),
      flag: newFlag.trim() || "🌍",
      serviceIds: [],
    };
    setCountries((prev) => [...prev, country]);
    setNewName(""); setNewCode(""); setNewFlag("");
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this country?")) {
      setCountries((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleSaveEdit = (id: string) => {
    setCountries((prev) => prev.map((c) => (c.id === id ? { ...c, name: editName } : c)));
    setEditId(null);
  };

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>Countries Management</h2>
        <button className={styles.addBtn} onClick={() => setShowAdd((v) => !v)}>
          <IconPlus size={15} />
          Add Country
        </button>
      </div>

      {showAdd && (
        <div className={styles.addRow}>
          <input className={styles.input} placeholder="Name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <input className={styles.inputSm} placeholder="Code (e.g. TJ)" value={newCode} onChange={(e) => setNewCode(e.target.value)} />
          <input className={styles.inputSm} placeholder="Flag emoji" value={newFlag} onChange={(e) => setNewFlag(e.target.value)} />
          <button className={styles.saveBtn} onClick={handleAdd}>Save</button>
          <button className={styles.cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
        </div>
      )}

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Country</th>
              <th>Code</th>
              <th>Services</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {countries.map((c) => (
              <tr key={c.id}>
                <td>
                  {editId === c.id ? (
                    <input className={styles.input} value={editName} onChange={(e) => setEditName(e.target.value)} autoFocus onKeyDown={(e) => e.key === "Enter" && handleSaveEdit(c.id)} />
                  ) : (
                    <span className={styles.countryName}>{c.flag} {c.name}</span>
                  )}
                </td>
                <td className={styles.mono}>{c.code}</td>
                <td className={styles.mono}>{c.serviceIds.length}</td>
                <td>
                  <div className={styles.actions}>
                    {editId === c.id ? (
                      <>
                        <button className={styles.saveBtn} onClick={() => handleSaveEdit(c.id)}>Save</button>
                        <button className={styles.cancelBtn} onClick={() => setEditId(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className={styles.actionBtn} onClick={() => { setEditId(c.id); setEditName(c.name); }} aria-label="Edit"><IconPencil size={14} /></button>
                        <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(c.id)} aria-label="Delete"><IconTrash size={14} /></button>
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
