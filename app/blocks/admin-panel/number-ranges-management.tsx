import { useState } from "react";
import { IconTrash } from "@tabler/icons-react";
import { NUMBER_RANGES } from "~/data/mock-data";
import type { NumberRange } from "~/data/mock-data";
import styles from "./number-ranges-management.module.css";

export function NumberRangesManagement() {
  const [ranges, setRanges] = useState<NumberRange[]>(NUMBER_RANGES);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const deleteRange = (id: string) => { setRanges((prev) => prev.filter((r) => r.id !== id)); setDeleteConfirm(null); };

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <h3 className={styles.title}>Number Ranges</h3>
      </div>
      <div className={styles.table}>
        <div className={styles.thead}>
          <span>Prefix</span>
          <span>Service</span>
          <span>OTPs Processed</span>
          <span>Actions</span>
        </div>
        {ranges.map((range) => (
          <div key={range.id} className={styles.row}>
            <div className={styles.cell}><span className={styles.prefix}>#{range.prefix}</span></div>
            <div className={styles.cell}><span>{range.serviceName}</span></div>
            <div className={styles.cell}><span className={styles.mono}>{range.totalOtps.toLocaleString()}</span></div>
            <div className={styles.actions}>
              {deleteConfirm === range.id ? (
                <><button className={styles.iconBtnDanger} onClick={() => deleteRange(range.id)}>Yes</button>
                  <button className={styles.iconBtn} onClick={() => setDeleteConfirm(null)}>No</button></>
              ) : (
                <button className={styles.iconBtnDanger} onClick={() => setDeleteConfirm(range.id)}><IconTrash size={14} /></button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
