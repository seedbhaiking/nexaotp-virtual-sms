import { IconCheck } from "@tabler/icons-react";
import styles from "./wizard-step-indicator.module.css";

const STEPS = [
  { label: "Service" },
  { label: "Country" },
  { label: "Range" },
  { label: "Confirm" },
];

interface WizardStepIndicatorProps {
  currentStep: number;
}

export function WizardStepIndicator({ currentStep }: WizardStepIndicatorProps) {
  return (
    <div className={styles.indicator}>
      {STEPS.map((step, index) => {
        const stepNum = index + 1;
        const isDone = stepNum < currentStep;
        const isActive = stepNum === currentStep;
        return (
          <div key={step.label} className={styles.stepWrapper}>
            <div className={`${styles.step} ${isDone ? styles.done : ""} ${isActive ? styles.active : ""}`}>
              {isDone ? <IconCheck size={14} /> : <span>{stepNum}</span>}
            </div>
            <span className={`${styles.label} ${isActive ? styles.activeLabel : ""}`}>{step.label}</span>
            {index < STEPS.length - 1 && (
              <div className={`${styles.connector} ${isDone ? styles.connectorDone : ""}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
