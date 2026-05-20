import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { COUNTRIES, type Country } from "~/data/mock-data";
import styles from "./country-selection-step.module.css";

interface CountrySelectionStepProps {
  selectedServiceId: string | null;
  selectedCountryId: string | null;
  onSelect: (country: Country) => void;
}

export function CountrySelectionStep({ selectedServiceId, selectedCountryId, onSelect }: CountrySelectionStepProps) {
  const [query, setQuery] = useState("");

  const filtered = COUNTRIES
    .filter((c) => !selectedServiceId || c.serviceIds.includes(selectedServiceId))
    .filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className={styles.searchWrap}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          type="text"
          className={styles.search}
          placeholder="Search countries..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className={styles.list}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>No countries found</div>
        ) : (
          filtered.map((country) => (
            <button
              key={country.id}
              className={`${styles.item} ${selectedCountryId === country.id ? styles.selected : ""}`}
              onClick={() => onSelect(country)}
              type="button"
            >
              <span className={styles.flag}>{country.flag}</span>
              <span className={styles.name}>{country.name}</span>
              <span className={styles.code}>{country.code}</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
