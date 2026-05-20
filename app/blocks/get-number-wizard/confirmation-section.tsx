import { useNavigate } from "react-router";
import { IconBolt } from "@tabler/icons-react";
import type { Service, Country, NumberRange } from "~/data/mock-data";
import styles from "./confirmation-section.module.css";

interface ConfirmationSectionProps {
  service: Service | null;
  country: Country | null;
  range: NumberRange | null;
}

export function ConfirmationSection({ service, country, range }: ConfirmationSectionProps) {
  const navigate = useNavigate();
  const isReady = service && country && range;

  const handleGetNumber = () => {
    if (!isReady) return;
    // In a real app this would call API - navigate to dashboard
    navigate("/");
  };

  return (
    <div className={styles.card}>
      <p className={styles.title}>Confirm Selection</p>
      <div className={styles.rows}>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Service</span>
          <span className={styles.rowValue}>{service ? `${service.icon} ${service.name}` : "—"}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Country</span>
          <span className={styles.rowValue}>{country ? `${country.flag} ${country.name}` : "—"}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Number Range</span>
          <span className={styles.rowValue}>{range ? `# ${range.prefix}` : "—"}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.rowLabel}>Lease Duration</span>
          <span className={styles.rowValue}>30 minutes</span>
        </div>
      </div>
      <button className={styles.btn} onClick={handleGetNumber} disabled={!isReady}>
        <IconBolt size={18} />
        Get Number
      </button>
    </div>
  );
}
