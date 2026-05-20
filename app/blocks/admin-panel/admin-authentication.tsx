import { useState } from "react";
import { useForm } from "react-hook-form";
import { IconLock, IconShieldCheck, IconEye, IconEyeOff } from "@tabler/icons-react";
import { ADMIN_PASSWORD } from "../../data/mock-data";
import styles from "./admin-authentication.module.css";

interface AuthForm {
  password: string;
}

interface AdminAuthenticationProps {
  onAuthenticated: () => void;
}

export function AdminAuthentication({ onAuthenticated }: AdminAuthenticationProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<AuthForm>();

  const onSubmit = ({ password }: AuthForm) => {
    if (password === ADMIN_PASSWORD) {
      onAuthenticated();
    } else {
      setError("Invalid password. Please try again.");
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <IconShieldCheck size={32} />
        </div>
        <h1 className={styles.title}>Admin Access</h1>
        <p className={styles.subtitle}>Enter your admin password to continue</p>

        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fieldWrap}>
            <div className={styles.inputRow}>
              <IconLock size={16} className={styles.inputIcon} />
              <input
                {...register("password", { required: true })}
                type={showPassword ? "text" : "password"}
                className={styles.input}
                placeholder="Admin password"
                autoComplete="current-password"
                onChange={() => setError("")}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <IconEyeOff size={16} /> : <IconEye size={16} />}
              </button>
            </div>
            {error && <p className={styles.errorMsg}>{error}</p>}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
            Unlock Admin Panel
          </button>
        </form>

        <p className={styles.hint}>Default password: admin123</p>
      </div>
    </div>
  );
}
