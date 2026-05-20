import { useState } from "react";
import { useNavigate } from "react-router";
import { IconLoader, IconCircleCheck } from "@tabler/icons-react";
import type { Service, Country, NumberRange } from "~/data/mock-data";
import styles from "./confirmation-and-submission.module.css";

interface ConfirmationAndSubmissionProps {
  selectedService: Service;
  selectedCountry: Country;
  selectedRange: NumberRange;
}

export function ConfirmationAndSubmission({
  selectedService,
  selectedCountry,
  selectedRange,
}: ConfirmationAndSubmissionProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate API call with fallback dummy number
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => navigate("/"), 1000);
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Confirm Your Selection</h2>
      <p className={styles.subtitle}>Review your choices before allocating a virtual number</p>

      <div className={styles.summary}>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Service</span>
          <span className={styles.summaryValue}>{selectedService.icon} {selectedService.name}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Country</span>
          <span className={styles.summaryValue}>{selectedCountry.flag} {selectedCountry.name}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Number Range</span>
          <span className={styles.summaryValue}>#{selectedRange.prefix}</span>
        </div>
        <div className={styles.summaryRow}>
          <span className={styles.summaryLabel}>Lease Duration</span>
          <span className={styles.summaryValue}>30 minutes</span>
        </div>
      </div>

      <p className={styles.terms}>
        By clicking &quot;Get Number&quot;, you agree that this number is for verification purposes only. 
        Numbers expire automatically after 30 minutes. No charges will be applied for failed OTPs.
      </p>

      <button
        className={styles.submitBtn}
        onClick={handleSubmit}
        disabled={loading || success}
      >
        {loading ? (
          <><IconLoader size={18} className={styles.spinner} /> Allocating Number...</>
        ) : success ? (
          <><IconCircleCheck size={18} /> Number Allocated!</>
        ) : (
          "Get Number"
        )}
      </button>
    </div>
  );
}
