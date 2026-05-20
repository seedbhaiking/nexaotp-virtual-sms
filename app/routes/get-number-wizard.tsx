import { useState } from "react";
import { SERVICES, COUNTRIES, NUMBER_RANGES } from "~/data/mock-data";
import type { Service, Country, NumberRange } from "~/data/mock-data";
import { WizardProgressIndicator } from "~/blocks/get-number-wizard/wizard-progress-indicator";
import { ServiceSelectionStep } from "~/blocks/get-number-wizard/service-selection-step";
import { CountrySelectionStep } from "~/blocks/get-number-wizard/country-selection-step";
import { NumberRangeSelectionStep } from "~/blocks/get-number-wizard/number-range-selection-step";
import { ConfirmationAndSubmission } from "~/blocks/get-number-wizard/confirmation-and-submission";
import styles from "./get-number-wizard.module.css";

export default function GetNumberWizardPage() {
  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedRange, setSelectedRange] = useState<NumberRange | null>(null);

  const completedSteps: number[] = [];
  if (selectedService) completedSteps.push(0);
  if (selectedCountry) completedSteps.push(1);
  if (selectedRange) completedSteps.push(2);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setSelectedCountry(null);
    setSelectedRange(null);
    setStep(1);
  };

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setSelectedRange(null);
    setStep(2);
  };

  const handleRangeSelect = (range: NumberRange) => {
    setSelectedRange(range);
    setStep(3);
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Get Number</h1>
          <p className={styles.pageSubtitle}>Allocate a virtual number for OTP verification</p>
        </div>
        <WizardProgressIndicator
          currentStep={step}
          onStepClick={setStep}
          completedSteps={completedSteps}
        />
        <div className={styles.card}>
          {step === 0 && (
            <ServiceSelectionStep
              services={SERVICES}
              selected={selectedService}
              onSelect={handleServiceSelect}
            />
          )}
          {step === 1 && selectedService && (
            <CountrySelectionStep
              countries={COUNTRIES}
              selectedService={selectedService}
              selected={selectedCountry}
              onSelect={handleCountrySelect}
            />
          )}
          {step === 2 && selectedService && selectedCountry && (
            <NumberRangeSelectionStep
              ranges={NUMBER_RANGES}
              selectedService={selectedService}
              selectedCountry={selectedCountry}
              selected={selectedRange}
              onSelect={handleRangeSelect}
            />
          )}
          {step === 3 && selectedService && selectedCountry && selectedRange && (
            <ConfirmationAndSubmission
              selectedService={selectedService}
              selectedCountry={selectedCountry}
              selectedRange={selectedRange}
            />
          )}
        </div>
        {step < 3 && (
          <div className={styles.navRow}>
            <button
              className={styles.backBtn}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              Back
            </button>
            <button
              className={styles.nextBtn}
              onClick={() => setStep((s) => s + 1)}
              disabled={
                (step === 0 && !selectedService) ||
                (step === 1 && !selectedCountry) ||
                (step === 2 && !selectedRange)
              }
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
