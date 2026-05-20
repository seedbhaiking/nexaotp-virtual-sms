import { useState } from 'react';
import { IconShield, IconLock, IconAlertCircle } from '@tabler/icons-react';
import { ADMIN_PASSWORD } from '~/data/mock-data';
import styles from './admin-authentication.module.css';

interface AdminAuthenticationProps {
  onAuthenticated: () => void;
  className?: string;
}

export function AdminAuthentication({ onAuthenticated, className }: AdminAuthenticationProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onAuthenticated();
    } else {
      setError(true);
      setPassword('');
    }
  };

  return (
    <div className={`${styles.overlay} ${className ?? ''}`}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <IconShield size={28} />
        </div>
        <h2 className={styles.title}>Admin Panel</h2>
        <p className={styles.subtitle}>Enter the administrator password to continue</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputWrap}>
            <IconLock size={16} className={styles.inputIcon} />
            <input
              className={`${styles.input} ${error ? styles.error : ''}`}
              type="password"
              placeholder="Admin password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(false); }}
              autoFocus
            />
          </div>
          {error && (
            <div className={styles.errorMsg}>
              <IconAlertCircle size={16} />
              Incorrect password. Please try again.
            </div>
          )}
          <button className={styles.submitBtn} type="submit">
            <IconShield size={16} />
            Access Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
