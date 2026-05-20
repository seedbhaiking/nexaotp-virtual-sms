import { useState } from "react";
import { IconDeviceFloppy, IconCheck } from "@tabler/icons-react";
import { WATERMARK_MESSAGE } from "~/data/mock-data";
import styles from "./system-settings.module.css";

export function SystemSettings() {
  const [watermark, setWatermark] = useState(WATERMARK_MESSAGE);
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState("");
  const [saved, setSaved] = useState<string | null>(null);

  const saveWatermark = () => { setSaved("watermark"); setTimeout(() => setSaved(null), 2000); };

  const savePassword = () => {
    if (!newPw.trim()) { setPwError("New password cannot be empty"); return; }
    if (newPw !== confirmPw) { setPwError("Passwords do not match"); return; }
    setPwError("");
    setSaved("password");
    setCurrentPw(""); setNewPw(""); setConfirmPw("");
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Global Watermark Message</h3>
        <textarea
          className={styles.textarea}
          value={watermark}
          onChange={(e) => setWatermark(e.target.value)}
          rows={3}
          placeholder="Enter a message to broadcast to all users..."
        />
        <button className={styles.saveBtn} onClick={saveWatermark}>
          {saved === "watermark" ? <><IconCheck size={15} /> Saved!</> : <><IconDeviceFloppy size={15} /> Save Watermark</>}
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Change Admin Password</h3>
        <input className={styles.input} type="password" placeholder="Current password" value={currentPw} onChange={(e) => setCurrentPw(e.target.value)} />
        <input className={styles.input} type="password" placeholder="New password" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
        <input className={styles.input} type="password" placeholder="Confirm new password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} />
        {pwError && <p className={styles.error}>{pwError}</p>}
        <button className={styles.saveBtn} onClick={savePassword}>
          {saved === "password" ? <><IconCheck size={15} /> Saved!</> : <><IconDeviceFloppy size={15} /> Update Password</>}
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>API Balance</h3>
        <div className={styles.balanceCard}>
          <span className={styles.balanceLabel}>Current Balance</span>
          <span className={styles.balanceValue}>$3.20</span>
          <span className={styles.balanceNote}>Via external API provider</span>
        </div>
      </div>
    </div>
  );
}
