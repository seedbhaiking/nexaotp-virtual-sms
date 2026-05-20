import { useState } from "react";
import { IconSearch, IconCircleCheck } from "@tabler/icons-react";
import type { Service } from "../../data/mock-data";
import styles from "./service-selection-step.module.css";

interface ServiceSelectionStepProps {
  services: Service[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ServiceSelectionStep({ services, selectedId, onSelect }: ServiceSelectionStepProps) {
  const [query, setQuery] = useState("");

  const filtered = services.filter(
    (s) =>
      s.status === "enabled" &&
      s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className={styles.step}>
      <h2 className={styles.heading}>Select a Service</h2>
      <p className={styles.subheading}>Choose the platform you need verification for</p>

      <div className={styles.searchWrap}>
        <IconSearch size={16} className={styles.searchIcon} />
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search services..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className={styles.grid}>
        {filtered.map((service) => (
          <button
            key={service.id}
            className={`${styles.serviceCard} ${selectedId === service.id ? styles.selected : ""}`}
            onClick={() => onSelect(service.id)}
          >
            <span className={styles.serviceIcon}>{service.icon}</span>
            <span className={styles.serviceName}>{service.name}</span>
            <span className={styles.serviceOtps}>{service.totalOtps.toLocaleString()} OTPs</span>
            {selectedId === service.id && (
              <IconCircleCheck size={18} className={styles.checkIcon} />
            )}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className={styles.noResults}>No services found matching &ldquo;{query}&rdquo;</p>
      )}
    </div>
  );
}
