import { useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import type { Service } from "~/data/mock-data";
import styles from "./service-selection-step.module.css";

interface ServiceSelectionStepProps {
  services: Service[];
  selected: Service | null;
  onSelect: (service: Service) => void;
}

export function ServiceSelectionStep({ services, selected, onSelect }: ServiceSelectionStepProps) {
  const [query, setQuery] = useState("");

  const filtered = services.filter(
    (s) => s.status === "enabled" && s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Select a Service</h2>
      <p className={styles.subtitle}>Choose the platform you need to verify</p>
      <div className={styles.searchWrapper}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search services..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className={styles.grid}>
        {filtered.map((service) => (
          <button
            key={service.id}
            className={`${styles.serviceCard} ${selected?.id === service.id ? styles.selected : ""}`}
            onClick={() => onSelect(service)}
          >
            <span className={styles.icon}>{service.icon}</span>
            <span className={styles.name}>{service.name}</span>
            <span className={styles.otps}>{service.totalOtps.toLocaleString()} OTPs</span>
          </button>
        ))}
      </div>
    </div>
  );
}
