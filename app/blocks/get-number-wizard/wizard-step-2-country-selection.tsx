import { useState } from 'react';
import { COUNTRIES, SERVICES } from '~/data/mock-data';
import styles from './wizard-step-2-country-selection.module.css';

interface WizardStep2Props {
  serviceId: string;
  selectedCountryId: string | null;
  onSelect: (countryId: string) => void;
  className?: string;
}

export function WizardStep2CountrySelection({ serviceId, selectedCountryId, onSelect, className }: WizardStep2Props) {
  const [query, setQuery] = useState('');
  const service = SERVICES.find((s) => s.id === serviceId);
  const available = COUNTRIES.filter((c) => c.serviceIds.includes(serviceId));
  const filtered = available.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <h2 className={styles.title}>Select a Country</h2>
      <p className={styles.subtitle}>Countries available for {service?.name}</p>
      <input
        className={styles.search}
        type="text"
        placeholder="Search countries..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className={styles.list}>
        {filtered.length === 0 && <p className={styles.empty}>No countries found</p>}
        {filtered.map((country) => (
          <div
            key={country.id}
            className={`${styles.countryItem} ${selectedCountryId === country.id ? styles.selected : ''}`}
            onClick={() => onSelect(country.id)}
          >
            <span className={styles.flag}>{country.flag}</span>
            <span className={styles.name}>{country.name}</span>
            <span className={styles.code}>{country.code}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
