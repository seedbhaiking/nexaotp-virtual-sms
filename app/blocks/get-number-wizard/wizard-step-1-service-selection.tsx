import { SERVICES } from '~/data/mock-data';
import styles from './wizard-step-1-service-selection.module.css';

interface WizardStep1Props {
  selectedServiceId: string | null;
  onSelect: (serviceId: string) => void;
  className?: string;
}

export function WizardStep1ServiceSelection({ selectedServiceId, onSelect, className }: WizardStep1Props) {
  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      <h2 className={styles.title}>Select a Service</h2>
      <p className={styles.subtitle}>Choose the platform you need a verification code for</p>
      <div className={styles.grid}>
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className={[
              styles.serviceCard,
              selectedServiceId === service.id ? styles.selected : '',
              service.status === 'disabled' ? styles.disabled : '',
            ].join(' ')}
            onClick={() => service.status === 'enabled' && onSelect(service.id)}
          >
            <span className={styles.icon}>{service.icon}</span>
            <span className={styles.name}>{service.name}</span>
            <span className={`${styles.badge} ${service.status === 'enabled' ? styles.enabled : styles['disabled-badge']}`}>
              {service.status}
            </span>
            <span className={styles.stats}>{service.totalOtps.toLocaleString()} OTPs</span>
          </div>
        ))}
      </div>
    </div>
  );
}
