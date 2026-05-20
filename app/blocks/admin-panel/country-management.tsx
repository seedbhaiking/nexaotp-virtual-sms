import { useState } from "react";
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react";
import { COUNTRIES, SERVICES, type Country } from "~/data/mock-data";
import styles from "./country-management.module.css";

export function CountryManagement() {
  const [countries, setCountries] = useState<Country[]>(COUNTRIES);

  const getServiceNames = (ids: string[]) =>
    ids.map((id) => SERVICES.find((s) => s.id === id)?.name).filter(Boolean);

  const deleteCountry = (id: string) => {
    if (confirm("Delete this country?")) {
      setCountries((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <span className={styles.toolbarTitle}>Countries</span>
        <button className={styles.addBtn} type="button"><IconPlus size={14} /> Add Country</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Name</th>
            <th>Code</th>
            <th>Services</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {countries.map((c) => (
            <tr key={c.id}>
              <td><span className={styles.flag}>{c.flag}</span></td>
              <td><span className={styles.name}>{c.name}</span></td>
              <td><span className={styles.code}>{c.code}</span></td>
              <td>
                <div className={styles.services}>
                  {getServiceNames(c.serviceIds).map((n) => (
                    <span key={n} className={styles.servicePill}>{n}</span>
                  ))}
                </div>
              </td>
              <td>
                <div className={styles.actions}>
                  <button className={styles.actionBtn} type="button" title="Edit"><IconEdit size={14} /></button>
                  <button className={`${styles.actionBtn} ${styles.delete}`} type="button" title="Delete" onClick={() => deleteCountry(c.id)}><IconTrash size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
