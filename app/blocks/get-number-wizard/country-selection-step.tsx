import { useState } from "react";
import { IconSearch, IconCircleCheck } from "@tabler/icons-react";
import type { Country } from "../../data/mock-data";
import styles from "./country-selection-step.module.css";

interface CountrySelectionStepProps {
  countries: Country[];
  selectedServiceId: string;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function CountrySelectionStep({ countries, selectedServiceId, selectedId, onSelect }: CountrySelectionStepProps) {
  const [query, setQuery] = useState("");

  const filtered = countries.filter(
    (c) =>
      c.serviceIds.includes(selectedServiceId) &&
      c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.step}>
      <h2 className={styles.heading}>Select a Country</h2>
      <p className={styles.subheading}>Choose the country for your virtual number</p>

      <div className={styles.searchWrap}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search countries..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className={styles.list}>
        {filtered.map((country) => (
          <button
            key={country.id}
            className={`${styles.countryRow} ${selectedId === country.id ? styles.selected : ""}`}
            onClick={() => onSelect(country.id)}
          >
            <span className={styles.flag}>{country.flag}</span>
            <div className={styles.info}>
              <span className={styles.name}>{country.name}</span>
              <span className={styles.code}>{country.code}</span>
            </div>
            <span className={styles.availBadge}>Available</span>
            {selectedId === country.id && (
              <IconCircleCheck size={18} className={styles.checkIcon} />
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className={styles.noResults}>No countries available for this service</p>
      )}
    </div>
  );
}
