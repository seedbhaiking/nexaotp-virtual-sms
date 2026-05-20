import { useState } from 'react';
import { IconBell, IconLock, IconWallet } from '@tabler/icons-react';
import { WATERMARK_MESSAGE } from '~/data/mock-data';
import styles from './system-settings.module.css';

interface SystemSettingsProps {
  className?: string;
}

export function SystemSettings({ className }: SystemSettingsProps) {
  const [watermark, setWatermark] = useState(WATERMARK_MESSAGE);
  const [savedWatermark, setSavedWatermark] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savedPassword, setSavedPassword] = useState(false);

  const handleSaveWatermark = () => {
    setSavedWatermark(true);
    setTimeout(() => setSavedWatermark(false), 2000);
  };

  const handleSavePassword = () => {
    if (newPassword && newPassword === confirmPassword) {
      setSavedPassword(true);
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setSavedPassword(false), 2000);
    }
  };

  return (
    <div className={`${styles.container} ${className ?? ''}`}>
      {/* Watermark */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}><IconBell size={16} /> Watermark Message</h3>
        <div className={styles.field}>
          <label className={styles.label}>Broadcast message to all users</label>
          <textarea
            className={styles.textarea}
            value={watermark}
            onChange={(e) => setWatermark(e.target.value)}
          />
        </div>
        <button className={styles.saveBtn} onClick={handleSaveWatermark}>Save Message</button>
        {savedWatermark && <span className={styles.savedMsg}>✓ Saved!</span>}
      </div>

      {/* Password */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}><IconLock size={16} /> Change Admin Password</h3>
        <div className={styles.field}>
          <label className={styles.label}>New Password</label>
          <input className={styles.input} type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password" />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Confirm Password</label>
          <input className={styles.input} type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm password" />
        </div>
        <button className={styles.saveBtn} onClick={handleSavePassword}>Update Password</button>
        {savedPassword && <span className={styles.savedMsg}>✓ Password updated!</span>}
      </div>

      {/* Balance */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}><IconWallet size={16} /> API Provider Balance</h3>
        <div className={styles.balanceDisplay}>
          <div>
            <p className={styles.balanceValue}>$3.20</p>
            <p className={styles.balanceMeta}>Available API credits</p>
          </div>
        </div>
      </div>
    </div>
  );
}
