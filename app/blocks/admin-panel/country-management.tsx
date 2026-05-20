import { useState } from 'react';
import { IconPlus, IconEdit, IconTrash } from '@tabler/icons-react';
import { COUNTRIES } from '~/data/mock-data';
import type { Country } from '~/data/mock-data';
import styles from './country-management.module.css';

interface CountryManagementProps {
  className?: string;
}

export function CountryManagement({ className }: CountryManagementProps) {
  const [countries, setCountries] = useState<Country[]>(COUNTRIES);

  const handleDelete = (id: string) => setCountries((prev) => prev.filter((c) => c.id !== id));

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Country Management</h3>
        <button className={styles.addBtn}>
          <IconPlus size={14} /> Add Country
        </button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Country</th>
            <th className={styles.th}>Code</th>
            <th className={styles.th}>Services</th>
            <th className={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((country) => (
            <tr key={country.id} className={styles.tr}>
              <td className={styles.td}>{country.flag} {country.name}</td>
              <td className={styles.td}><code>{country.code}</code></td>
              <td className={styles.td}>
                <span className={styles.serviceCount}>{country.serviceIds.length} services</span>
              </td>
              <td className={styles.td}>
                <div className={styles.actions}>
                  <button className={styles.iconBtn} title="Edit">
                    <IconEdit size={13} />
                  </button>
                  <button className={`${styles.iconBtn} ${styles.delete}`} onClick={() => handleDelete(country.id)} title="Delete">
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
