import { useState } from "react";
import { useForm } from "react-hook-form";
import { IconDeviceFloppy, IconWallet, IconSpeakerphone, IconLock } from "@tabler/icons-react";
import { WATERMARK_MESSAGE } from "../../data/mock-data";
import styles from "./system-settings.module.css";

interface SettingsForm {
  watermark: string;
  newPassword: string;
  confirmPassword: string;
}

export function SystemSettings() {
  const [saved, setSaved] = useState(false);
  const [apiBalance] = useState("$3.20");
  const { register, handleSubmit, watch, formState: { errors } } = useForm<SettingsForm>({
    defaultValues: { watermark: WATERMARK_MESSAGE, newPassword: "", confirmPassword: "" },
  });

  const onSubmit = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className={styles.section}>
      <h2 className={styles.title}>System Settings</h2>

      <div className={styles.balanceCard}>
        <div className={styles.balanceIcon}><IconWallet size={20} /></div>
        <div>
          <div className={styles.balanceLabel}>Live API Balance</div>
          <div className={styles.balanceValue}>{apiBalance}</div>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.field}>
          <label className={styles.label}>
            <IconSpeakerphone size={14} />
            Global Watermark Message
          </label>
          <textarea
            {...register("watermark")}
            className={styles.textarea}
            rows={3}
            placeholder="Enter watermark / announcement message for all users..."
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            <IconLock size={14} />
            New Admin Password
          </label>
          <input
            {...register("newPassword", {
              minLength: { value: 6, message: "Min 6 characters" },
            })}
            type="password"
            className={styles.input}
            placeholder="Leave blank to keep current password"
          />
          {errors.newPassword && <p className={styles.error}>{errors.newPassword.message}</p>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>
            <IconLock size={14} />
            Confirm New Password
          </label>
          <input
            {...register("confirmPassword", {
              validate: (v) => !watch("newPassword") || v === watch("newPassword") || "Passwords do not match",
            })}
            type="password"
            className={styles.input}
            placeholder="Repeat new password"
          />
          {errors.confirmPassword && <p className={styles.error}>{errors.confirmPassword.message}</p>}
        </div>

        <div className={styles.footer}>
          {saved && <span className={styles.savedMsg}>Settings saved!</span>}
          <button type="submit" className={styles.saveBtn}>
            <IconDeviceFloppy size={16} />
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
