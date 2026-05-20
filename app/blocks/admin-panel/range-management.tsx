import { useState } from 'react';
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-react';
import { NUMBER_RANGES } from '~/data/mock-data';
import type { NumberRange } from '~/data/mock-data';
import styles from './range-management.module.css';

interface RangeManagementProps {
  className?: string;
}

export function RangeManagement({ className }: RangeManagementProps) {
  const [ranges, setRanges] = useState<NumberRange[]>(NUMBER_RANGES);

  const handleDelete = (id: string) => setRanges((prev) => prev.filter((r) => r.id !== id));

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Range Management</h3>
        <button className={styles.addBtn}>
          <IconPlus size={14} /> Add Range
        </button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Prefix</th>
            <th className={styles.th}>Service</th>
            <th className={styles.th}>Total OTPs</th>
            <th className={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ranges.map((range) => (
            <tr key={range.id} className={styles.tr}>
              <td className={styles.td}><span className={styles.prefix}>#{range.prefix}</span></td>
              <td className={styles.td}>{range.serviceName}</td>
              <td className={styles.td}>{range.totalOtps.toLocaleString()}</td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  <button className={styles.iconBtn} title="Edit">
                    <IconEdit size={13} />
                  </button>
                  <button className={`${styles.iconBtn} ${styles.delete}`} onClick={() => handleDelete(range.id)} title="Delete">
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
