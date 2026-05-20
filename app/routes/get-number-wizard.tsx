import { useState } from "react";
import { useParams } from "react-router";
import { WizardStepIndicator } from "../blocks/get-number-wizard/wizard-step-indicator";
import { ServiceSelectionStep } from "../blocks/get-number-wizard/service-selection-step";
import { CountrySelectionStep } from "../blocks/get-number-wizard/country-selection-step";
import { RangeSelectionStep } from "../blocks/get-number-wizard/range-selection-step";
import { ConfirmationAndAction } from "../blocks/get-number-wizard/confirmation-and-action";
import { SERVICES, COUNTRIES, NUMBER_RANGES } from "../data/mock-data";
import styles from "./get-number-wizard.module.css";

type WizardStep = 1 | 2 | 3 | 4;

export default function GetNumberWizardPage() {
  const { engine = '1' } = useParams();
  const [step, setStep] = useState<WizardStep>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedRangeId, setSelectedRangeId] = useState<string | null>(null);

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) ?? null;
  const selectedCountry = COUNTRIES.find((c) => c.id === selectedCountryId) ?? null;
  const selectedRange = NUMBER_RANGES.find((r) => r.id === selectedRangeId) ?? null;

  const goNext = () => setStep((s) => Math.min(s + 1, 4) as WizardStep);
  const goBack = () => setStep((s) => Math.max(s - 1, 1) as WizardStep);

  const canProceed = () => {
    if (step === 1) return selectedServiceId !== null;
    if (step === 2) return selectedCountryId !== null;
    if (step === 3) return selectedRangeId !== null;
    return false;
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Get Number {engine}</h1>
        <p className={styles.pageSubtitle}>Engine {engine} — Follow the steps to obtain your virtual number</p>
      </div>

      <div className={styles.wizardCard}>
        <WizardStepIndicator currentStep={step} />

        <div className={styles.stepContent}>
          {step === 1 && (
            <ServiceSelectionStep
              services={SERVICES}
              selectedId={selectedServiceId}
              onSelect={setSelectedServiceId}
            />
          )}
          {step === 2 && (
            <CountrySelectionStep
              countries={COUNTRIES}
              selectedServiceId={selectedServiceId!}
              selectedId={selectedCountryId}
              onSelect={setSelectedCountryId}
            />
          )}
          {step === 3 && (
            <RangeSelectionStep
              ranges={NUMBER_RANGES}
              selectedServiceId={selectedServiceId!}
              selectedId={selectedRangeId}
              onSelect={setSelectedRangeId}
            />
          )}
          {step === 4 && (
            <ConfirmationAndAction
              service={selectedService}
              country={selectedCountry}
              range={selectedRange}
              onConfirm={() => {}}
            />
          )}
        </div>

        {step < 4 && (
          <div className={styles.navButtons}>
            {step > 1 && (
              <button className={styles.backBtn} onClick={goBack}>
                Back
              </button>
            )}
            <button
              className={styles.nextBtn}
              onClick={goNext}
              disabled={!canProceed()}
            >
              {step === 3 ? "Review" : "Next"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
