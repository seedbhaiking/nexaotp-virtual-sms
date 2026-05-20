import { useState } from "react";
import { SidebarNav } from "~/components/sidebar-nav/sidebar-nav";
import { ServiceSelectionStep } from "~/blocks/get-number-wizard/service-selection-step";
import { CountrySelectionStep } from "~/blocks/get-number-wizard/country-selection-step";
import { RangeSelectionStep } from "~/blocks/get-number-wizard/range-selection-step";
import { ConfirmationSection } from "~/blocks/get-number-wizard/confirmation-section";
import type { Service, Country, NumberRange } from "~/data/mock-data";
import styles from "./get-number-wizard.module.css";

const STEPS = [
  { label: "Service", subtitle: "Choose a platform" },
  { label: "Country", subtitle: "Pick a country" },
  { label: "Range", subtitle: "Select number prefix" },
];

export default function GetNumberWizardPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedRange, setSelectedRange] = useState<NumberRange | null>(null);

  const currentStep = !selectedService ? 0 : !selectedCountry ? 1 : 2;

  return (
    <div className={styles.page}>
      <SidebarNav />
      <main className={styles.main}>
        <div className={styles.pageHeader}>
          <h1 className={styles.pageTitle}>Get Number</h1>
        </div>

        <div className={styles.content}>
          <div className={styles.wizard}>
            {STEPS.map((step, i) => {
              const state = i < currentStep ? "done" : i === currentStep ? "active" : "inactive";
              const isVisible = i <= currentStep;
              if (!isVisible) return null;
              return (
                <div key={i} className={styles.stepCard}>
                  <div className={styles.stepHeader}>
                    <div className={`${styles.stepNum} ${styles[state]}`}>{i + 1}</div>
                    <div>
                      <p className={styles.stepTitle}>{step.label}</p>
                      <p className={styles.stepSubtitle}>{step.subtitle}</p>
                    </div>
                  </div>
                  {i === 0 && (
                    <ServiceSelectionStep
                      selectedServiceId={selectedService?.id ?? null}
                      onSelect={(s) => { setSelectedService(s); setSelectedCountry(null); setSelectedRange(null); }}
                    />
                  )}
                  {i === 1 && (
                    <CountrySelectionStep
                      selectedServiceId={selectedService?.id ?? null}
                      selectedCountryId={selectedCountry?.id ?? null}
                      onSelect={(c) => { setSelectedCountry(c); setSelectedRange(null); }}
                    />
                  )}
                  {i === 2 && (
                    <RangeSelectionStep
                      selectedServiceId={selectedService?.id ?? null}
                      selectedRangeId={selectedRange?.id ?? null}
                      onSelect={setSelectedRange}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.sidebar}>
            <ConfirmationSection
              service={selectedService}
              country={selectedCountry}
              range={selectedRange}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
