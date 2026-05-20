import { useState } from "react";
import { IconLock, IconEye, IconEyeOff } from "@tabler/icons-react";
import { ADMIN_PASSWORD } from "~/data/mock-data";
import styles from "./admin-authentication.module.css";

interface AdminAuthenticationProps {
  onAuthenticated: () => void;
}

export function AdminAuthentication({ onAuthenticated }: AdminAuthenticationProps) {
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onAuthenticated();
    } else {
      setError("Invalid password. Please try again.");
      setPassword("");
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <IconLock size={28} />
        </div>
        <h2 className={styles.title}>Admin Access</h2>
        <p className={styles.subtitle}>Enter the admin password to continue</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputWrapper}>
            <input
              type={showPw ? "text" : "password"}
              className={styles.input}
              placeholder="Admin password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              autoFocus
            />
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <IconEyeOff size={16} /> : <IconEye size={16} />}
            </button>
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.submitBtn}>Authenticate</button>
        </form>
        <p className={styles.hint}>Default password: admin123</p>
      </div>
    </div>
  );
}
