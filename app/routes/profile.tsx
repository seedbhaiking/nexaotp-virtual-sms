import { useState } from "react";
import { IconUser, IconEdit, IconCheck, IconCamera } from "@tabler/icons-react";
import styles from "./profile.module.css";

const PROFILE_INITIAL = {
  username: 'seedbhai_user',
  email: 'user@seedbhai.com',
  telegram: '@SeedBhaiUser',
  joinDate: '2026-01-15',
  engine: 'Engine 1',
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(PROFILE_INITIAL);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(PROFILE_INITIAL);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setProfile(draft);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCancel = () => {
    setDraft(profile);
    setEditing(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconUser size={24} />
        </div>
        <div>
          <h1 className={styles.title}>Profile</h1>
          <p className={styles.subtitle}>Manage your account information</p>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.avatarCard}>
          <div className={styles.avatarWrap}>
            <div className={styles.avatar}>SB</div>
            <button className={styles.avatarEdit} aria-label="Change photo">
              <IconCamera size={16} />
            </button>
          </div>
          <div className={styles.avatarName}>{profile.username}</div>
          <div className={styles.avatarEmail}>{profile.email}</div>
          <div className={styles.joinDate}>
            Joined {new Date(profile.joinDate).toLocaleDateString('en', { month: 'long', year: 'numeric' })}
          </div>
          <div className={styles.engineBadge}>{profile.engine}</div>
        </div>

        <div className={styles.detailsCard}>
          <div className={styles.detailsHeader}>
            <span className={styles.detailsTitle}>Account Details</span>
            {!editing && (
              <button className={styles.editBtn} onClick={() => { setEditing(true); setDraft(profile); }}>
                <IconEdit size={14} />
                Edit
              </button>
            )}
          </div>

          {saved && (
            <div className={styles.savedMsg}>
              <IconCheck size={14} /> Profile saved successfully
            </div>
          )}

          <div className={styles.fields}>
            <Field
              label="Username"
              value={editing ? draft.username : profile.username}
              editing={editing}
              onChange={(v) => setDraft((d) => ({ ...d, username: v }))}
            />
            <Field
              label="Email"
              value={editing ? draft.email : profile.email}
              editing={editing}
              onChange={(v) => setDraft((d) => ({ ...d, email: v }))}
            />
            <Field
              label="Telegram"
              value={editing ? draft.telegram : profile.telegram}
              editing={editing}
              onChange={(v) => setDraft((d) => ({ ...d, telegram: v }))}
            />
            <Field
              label="Preferred Engine"
              value={editing ? draft.engine : profile.engine}
              editing={editing}
              onChange={(v) => setDraft((d) => ({ ...d, engine: v }))}
            />
          </div>

          {editing && (
            <div className={styles.actions}>
              <button className={styles.saveBtn} onClick={handleSave}>
                <IconCheck size={14} /> Save Changes
              </button>
              <button className={styles.cancelBtn} onClick={handleCancel}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label, value, editing, onChange,
}: { label: string; value: string; editing: boolean; onChange: (v: string) => void }) {
  return (
    <div className={styles.field}>
      <div className={styles.fieldLabel}>{label}</div>
      {editing ? (
        <input
          className={styles.fieldInput}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <div className={styles.fieldValue}>{value}</div>
      )}
    </div>
  );
}
