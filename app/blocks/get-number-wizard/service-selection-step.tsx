import { SERVICES, type Service } from "~/data/mock-data";
import styles from "./service-selection-step.module.css";

interface ServiceSelectionStepProps {
  selectedServiceId: string | null;
  onSelect: (service: Service) => void;
}

export function ServiceSelectionStep({ selectedServiceId, onSelect }: ServiceSelectionStepProps) {
  return (
    <div className={styles.grid}>
      {SERVICES.map((service) => (
        <button
          key={service.id}
          className={`${styles.card} ${selectedServiceId === service.id ? styles.selected : ""} ${service.status === "disabled" ? styles.disabled : ""}`}
          onClick={() => service.status === "enabled" && onSelect(service)}
          disabled={service.status === "disabled"}
          type="button"
        >
          <span className={styles.icon}>{service.icon}</span>
          <span className={styles.name}>{service.name}</span>
          {service.status === "disabled" ? (
            <span className={styles.disabledBadge}>Disabled</span>
          ) : (
            <span className={styles.badge}>{service.totalOtps.toLocaleString()} OTPs</span>
          )}
        </button>
      ))}
    </div>
  );
}
