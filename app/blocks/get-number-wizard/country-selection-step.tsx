import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import type { Country, Service } from "~/data/mock-data";
import styles from "./country-selection-step.module.css";

interface CountrySelectionStepProps {
  countries: Country[];
  selectedService: Service;
  selected: Country | null;
  onSelect: (country: Country) => void;
}

export function CountrySelectionStep({ countries, selectedService, selected, onSelect }: CountrySelectionStepProps) {
  const [query, setQuery] = useState("");

  const available = countries.filter(
    (c) => c.serviceIds.includes(selectedService.id) && c.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Select a Country</h2>
      <p className={styles.subtitle}>Available countries for {selectedService.icon} {selectedService.name}</p>
      <div className={styles.searchWrapper}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search countries..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className={styles.list}>
        {available.map((country) => (
          <button
            key={country.id}
            className={`${styles.countryItem} ${selected?.id === country.id ? styles.selected : ""}`}
            onClick={() => onSelect(country)}
          >
            <span className={styles.flag}>{country.flag}</span>
            <div className={styles.info}>
              <span className={styles.name}>{country.name}</span>
              <span className={styles.code}>{country.code}</span>
            </div>
            <span className={styles.badge}>Available</span>
          </button>
        ))}
        {available.length === 0 && (
          <p className={styles.empty}>No countries match your search</p>
        )}
      </div>
    </div>
  );
}
