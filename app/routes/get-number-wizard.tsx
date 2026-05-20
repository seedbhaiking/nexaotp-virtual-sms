import { useState } from 'react';
import styles from './get-number-wizard.module.css';
import { SidebarNavigation } from '~/blocks/get-number-wizard/sidebar-navigation';
import { WizardStep1ServiceSelection } from '~/blocks/get-number-wizard/wizard-step-1-service-selection';
import { WizardStep2CountrySelection } from '~/blocks/get-number-wizard/wizard-step-2-country-selection';
import { WizardStep3RangeSelection } from '~/blocks/get-number-wizard/wizard-step-3-range-selection';
import { ConfirmationAndAllocation } from '~/blocks/get-number-wizard/confirmation-and-allocation';

const STEPS = [
  { label: 'Service' },
  { label: 'Country' },
  { label: 'Range' },
  { label: 'Confirm' },
];

export default function GetNumberWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [countryId, setCountryId] = useState<string | null>(null);
  const [rangeId, setRangeId] = useState<string | null>(null);

  const canGoNext = [
    () => serviceId !== null,
    () => countryId !== null,
    () => rangeId !== null,
  ];

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) setCurrentStep((s) => s + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  return (
    <div className={styles.page}>
      <SidebarNavigation />
      <main className={styles.main}>
        <h1 className={styles.heading}>Get Number</h1>
        <p className={styles.subheading}>Allocate a virtual number in three easy steps</p>

        <div className={styles.stepIndicator}>
          {STEPS.map((step, idx) => (
            <>
              {idx > 0 && <div key={`conn-${idx}`} className={styles.connector} />}
              <div
                key={step.label}
                className={`${styles.step} ${idx === currentStep ? styles.active : ''} ${idx < currentStep ? styles.done : ''}`}
              >
                <span className={styles.stepNum}>{idx < currentStep ? '✓' : idx + 1}</span>
                {step.label}
              </div>
            </>
          ))}
        </div>

        <div className={styles.content}>
          {currentStep === 0 && (
            <WizardStep1ServiceSelection
              selectedServiceId={serviceId}
              onSelect={(id) => { setServiceId(id); setCountryId(null); setRangeId(null); }}
            />
          )}
          {currentStep === 1 && serviceId && (
            <WizardStep2CountrySelection
              serviceId={serviceId}
              selectedCountryId={countryId}
              onSelect={(id) => { setCountryId(id); setRangeId(null); }}
            />
          )}
          {currentStep === 2 && serviceId && (
            <WizardStep3RangeSelection
              serviceId={serviceId}
              selectedRangeId={rangeId}
              onSelect={setRangeId}
            />
          )}
          {currentStep === 3 && serviceId && countryId && rangeId && (
            <ConfirmationAndAllocation
              serviceId={serviceId}
              countryId={countryId}
              rangeId={rangeId}
              onBack={handleBack}
            />
          )}

          {currentStep < STEPS.length - 1 && (
            <div className={styles.navButtons}>
              <button className={styles.btnBack} onClick={handleBack} disabled={currentStep === 0}>
                Back
              </button>
              <button
                className={styles.btnNext}
                onClick={handleNext}
                disabled={!canGoNext[currentStep]?.()}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
