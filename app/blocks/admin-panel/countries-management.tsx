import { useState } from "react";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { COUNTRIES, SERVICES } from "~/data/mock-data";
import type { Country } from "~/data/mock-data";
import styles from "./countries-management.module.css";

export function CountriesManagement() {
  const [countries, setCountries] = useState<Country[]>(COUNTRIES);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const deleteCountry = (id: string) => { setCountries((prev) => prev.filter((c) => c.id !== id)); setDeleteConfirm(null); };

  return (
    <div className={styles.wrapper}>
      <div className={styles.tableHeader}>
        <h3 className={styles.title}>Countries</h3>
      </div>
      <div className={styles.table}>
        <div className={styles.thead}>
          <span>Country</span>
          <span>Code</span>
          <span>Services</span>
          <span>Actions</span>
        </div>
        {countries.map((country) => (
          <div key={country.id} className={styles.row}>
            <div className={styles.cell}>
              <span>{country.flag} {country.name}</span>
            </div>
            <div className={styles.cell}>
              <span className={styles.mono}>{country.code}</span>
            </div>
            <div className={styles.cell}>
              <span className={styles.serviceCount}>{country.serviceIds.length} services</span>
            </div>
            <div className={styles.actions}>
              {deleteConfirm === country.id ? (
                <>
                  <button className={styles.iconBtnDanger} onClick={() => deleteCountry(country.id)}>Yes</button>
                  <button className={styles.iconBtn} onClick={() => setDeleteConfirm(null)}>No</button>
                </>
              ) : (
                <button className={styles.iconBtnDanger} onClick={() => setDeleteConfirm(country.id)}>
                  <IconTrash size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
