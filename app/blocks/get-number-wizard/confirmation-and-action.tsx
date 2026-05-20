import { useNavigate } from "react-router";
import {
  IconBolt,
  IconSparkles,
  IconGlobe,
  IconHash,
} from "@tabler/icons-react";
import type { Service, Country, NumberRange } from "../../data/mock-data";
import styles from "./confirmation-and-action.module.css";

interface ConfirmationAndActionProps {
  service: Service | null;
  country: Country | null;
  range: NumberRange | null;
  onConfirm: () => void;
}

export function ConfirmationAndAction({ service, country, range, onConfirm }: ConfirmationAndActionProps) {
  const navigate = useNavigate();

  const handleGetNumber = () => {
    onConfirm();
    navigate("/console/1");
  };

  return (
    <div className={styles.step}>
      <h2 className={styles.heading}>Confirm Selection</h2>
      <p className={styles.subheading}>Review your choices before getting your number</p>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <div className={styles.summaryIcon}>
            <IconSparkles size={16} />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryLabel}>Service</span>
            <span className={styles.summaryValue}>
              {service ? `${service.icon} ${service.name}` : "—"}
            </span>
          </div>
        </div>

        <div className={styles.summaryRow}>
          <div className={styles.summaryIcon}>
            <IconGlobe size={16} />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryLabel}>Country</span>
            <span className={styles.summaryValue}>
              {country ? `${country.flag} ${country.name}` : "—"}
            </span>
          </div>
        </div>

        <div className={styles.summaryRow}>
          <div className={styles.summaryIcon}>
            <IconHash size={16} />
          </div>
          <div className={styles.summaryContent}>
            <span className={styles.summaryLabel}>Number Prefix</span>
            <span className={`${styles.summaryValue} ${styles.mono}`}>
              {range ? range.prefix : "—"}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.note}>
        Your number will be active for 30 minutes. A new lease will begin upon confirmation.
      </div>

      <button className={styles.confirmBtn} onClick={handleGetNumber}>
        <IconBolt size={18} />
        Get Number
      </button>
    </div>
  );
}
