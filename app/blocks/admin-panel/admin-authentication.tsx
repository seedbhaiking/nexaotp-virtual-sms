import { useState } from "react";
import { IconShieldLock } from "@tabler/icons-react";
import { ADMIN_PASSWORD } from "~/data/mock-data";
import styles from "./admin-authentication.module.css";

interface AdminAuthenticationProps {
  onAuthenticated: () => void;
}

export function AdminAuthentication({ onAuthenticated }: AdminAuthenticationProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onAuthenticated();
    } else {
      setError("Invalid admin password.");
    }
  };

  return (
    <div className={styles.overlay}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <div className={styles.iconWrap}><IconShieldLock size={28} /></div>
        <h2 className={styles.title}>Admin Access</h2>
        <p className={styles.subtitle}>Enter your admin password to continue</p>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="admin-pw">Password</label>
          <input
            id="admin-pw"
            type="password"
            className={styles.input}
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(""); }}
            autoFocus
          />
          {error && <span className={styles.error}>{error}</span>}
        </div>
        <button className={styles.btn} type="submit">Login</button>
      </form>
    </div>
  );
}
