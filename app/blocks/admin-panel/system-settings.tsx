import { useState } from "react";
import { IconDeviceFloppy } from "@tabler/icons-react";
import { WATERMARK_MESSAGE } from "~/data/mock-data";
import styles from "./system-settings.module.css";

export function SystemSettings() {
  const [watermark, setWatermark] = useState(WATERMARK_MESSAGE);
  const [adminPw, setAdminPw] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form className={styles.card} onSubmit={handleSave}>
      <p className={styles.title}>System Settings</p>

      <div className={styles.field}>
        <label className={styles.label}>Watermark Message</label>
        <textarea
          className={styles.textarea}
          value={watermark}
          onChange={(e) => setWatermark(e.target.value)}
          placeholder="Enter announcement text..."
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Change Admin Password</label>
        <input
          type="password"
          className={styles.input}
          value={adminPw}
          onChange={(e) => setAdminPw(e.target.value)}
          placeholder="New password (leave blank to keep current)"
        />
      </div>

      <div className={styles.row}>
        <span className={styles.rowLabel}>API Balance</span>
        <span className={styles.rowValue}>$3.20</span>
      </div>

      <button className={styles.saveBtn} type="submit">
        <IconDeviceFloppy size={15} /> Save Settings
      </button>
      {saved && <span className={styles.successMsg}>✓ Settings saved successfully</span>}
    </form>
  );
}
