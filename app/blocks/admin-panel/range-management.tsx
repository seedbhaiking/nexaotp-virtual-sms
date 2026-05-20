import { useState } from "react";
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import { NUMBER_RANGES, type NumberRange } from "~/data/mock-data";
import styles from "./range-management.module.css";

export function RangeManagement() {
  const [ranges, setRanges] = useState<NumberRange[]>(NUMBER_RANGES);

  const deleteRange = (id: string) => {
    if (confirm("Delete this range?")) {
      setRanges((prev) => prev.filter((r) => r.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <span className={styles.toolbarTitle}>Number Ranges</span>
        <button className={styles.addBtn} type="button"><IconPlus size={14} /> Add Range</button>
      </div>
      <table>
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
              <td><span className={styles.prefix}># {r.prefix}</span></td>
              <td><span className={styles.service}>{r.serviceName}</span></td>
              <td><span className={styles.otps}>{r.totalOtps.toLocaleString()}</span></td>
              <td>
                <div className={styles.actions}>
                  <button className={styles.actionBtn} type="button"><IconEdit size={14} /></button>
                  <button className={`${styles.actionBtn} ${styles.delete}`} type="button" onClick={() => deleteRange(r.id)}><IconTrash size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
