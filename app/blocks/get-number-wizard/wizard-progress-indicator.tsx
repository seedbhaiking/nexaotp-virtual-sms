import { IconCheck } from "@tabler/icons-react";
import styles from "./wizard-progress-indicator.module.css";

const STEPS = ["Service", "Country", "Range", "Confirm"];

interface WizardProgressIndicatorProps {
  currentStep: number; // 0-based
  onStepClick: (step: number) => void;
  completedSteps: number[];
}

export function WizardProgressIndicator({ currentStep, onStepClick, completedSteps }: WizardProgressIndicatorProps) {
  return (
    <div className={styles.wrapper}>
      {STEPS.map((label, idx) => {
        const isDone = completedSteps.includes(idx);
        const isActive = idx === currentStep;
        return (
          <button
            key={label}
            className={`${styles.step} ${isActive ? styles.active : ""} ${isDone ? styles.done : ""}`}
            onClick={() => (isDone || idx <= currentStep) && onStepClick(idx)}
            aria-current={isActive ? "step" : undefined}
          >
            <div className={styles.circle}>
              {isDone ? <IconCheck size={14} /> : <span>{idx + 1}</span>}
            </div>
            <span className={styles.label}>{label}</span>
            {idx < STEPS.length - 1 && <div className={`${styles.connector} ${isDone ? styles.connectorDone : ""}`} />}
          </button>
        );
      })}
    </div>
  );
}
