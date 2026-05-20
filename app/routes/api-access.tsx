import { useState } from "react";
import { IconKey, IconCopy, IconCheck, IconPlus, IconTrash } from "@tabler/icons-react";
import styles from "./api-access.module.css";

const BASE_URL = "https://api.seedbhai.com/v1";

const ENDPOINTS = [
  {
    method: 'POST', path: '/numbers/get', auth: 'X-API-Key',
    description: 'Request a virtual number',
    body: '{ "service": "telegram", "country": "TJ", "range": "992988XXX" }',
    response: '{ "success": true, "number": "+99298841XXX", "number_id": "nb_abc123", "expires_at": "..." }',
  },
  {
    method: 'GET', path: '/numbers/{number_id}/sms', auth: 'X-API-Key',
    description: 'Poll for OTP (call every 2s)',
    response: '{ "success": true, "otp": "847291", "message": "847291 is your code", "status": "received" }',
  },
  {
    method: 'GET', path: '/console/logs', auth: 'X-API-Key',
    description: 'Fetch your OTP console log',
    queryParams: '?limit=50&service=telegram',
    response: '{ "success": true, "data": [{ "id": "...", "otp": "...", "number": "..." }] }',
  },
  {
    method: 'GET', path: '/test/ping', auth: 'X-API-Key',
    description: 'Verify API key is valid',
    response: '{ "success": true, "message": "API key is valid", "plan": "standard" }',
  },
];

const MOCK_KEYS = [
  { id: 'k1', key: 'sb_live_a8d5c093••••••••••', created: '2026-04-16', active: true },
];

export default function ApiAccessPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const [keys, setKeys] = useState(MOCK_KEYS);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(null), 1800);
  };

  const handleDelete = (id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
  };

  const handleNewKey = () => {
    const newKey = { id: `k${Date.now()}`, key: 'sb_live_new••••••••••', created: new Date().toISOString().slice(0, 10), active: true };
    setKeys((prev) => [...prev, newKey]);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconKey size={24} />
        </div>
        <div className={styles.headerText}>
          <h1 className={styles.title}>API Access</h1>
          <p className={styles.subtitle}>Integrate Seed Bhai into bots, scripts and applications</p>
        </div>
        <button className={styles.newKeyBtn} onClick={handleNewKey}>
          <IconPlus size={16} />
          New API Key
        </button>
      </div>

      <div className={styles.baseUrlCard}>
        <div className={styles.baseUrlLabel}>BASE URL</div>
        <div className={styles.baseUrlRow}>
          <span className={styles.baseUrlValue}>{BASE_URL}</span>
          <span className={styles.authBadge}>Auth: X-API-Key: YOUR_KEY</span>
        </div>
      </div>

      <div className={styles.keysCard}>
        <div className={styles.keysTitle}>Your API Keys</div>
        {keys.length === 0 ? (
          <div className={styles.noKeys}>No API keys yet. Create one to get started.</div>
        ) : (
          <div className={styles.keysList}>
            {keys.map((k) => (
              <div key={k.id} className={styles.keyRow}>
                <IconKey size={16} className={styles.keyIcon} />
                <span className={styles.keyValue}>{k.key}</span>
                <span className={styles.keyDate}>{k.created}</span>
                <button
                  className={styles.copyBtn}
                  onClick={() => handleCopy(k.key, k.id)}
                  aria-label="Copy"
                >
                  {copied === k.id ? <IconCheck size={14} /> : <IconCopy size={14} />}
                </button>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDelete(k.id)}
                  aria-label="Delete"
                >
                  <IconTrash size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.endpointsSection}>
        <div className={styles.sectionLabel}>API ROUTES</div>
        <div className={styles.endpointsGrid}>
          {ENDPOINTS.map((ep) => (
            <div key={ep.path} className={styles.endpointCard}>
              <div className={styles.endpointHeader}>
                <span className={`${styles.methodBadge} ${styles[ep.method.toLowerCase()]}`}>{ep.method}</span>
                <span className={styles.endpointPath}>{ep.path}</span>
              </div>
              <div className={styles.endpointDesc}>{ep.description}</div>
              {ep.body && (
                <div className={styles.codeBlock}>
                  <div className={styles.codeLabel}>REQUEST BODY</div>
                  <code className={styles.code}>{ep.body}</code>
                </div>
              )}
              {ep.queryParams && (
                <div className={styles.codeBlock}>
                  <div className={styles.codeLabel}>QUERY PARAMS</div>
                  <code className={styles.code}>{ep.queryParams}</code>
                </div>
              )}
              <div className={styles.codeBlock}>
                <div className={styles.codeLabel}>RESPONSE</div>
                <code className={styles.code}>{ep.response}</code>
              </div>
              <button
                className={styles.testBtn}
                onClick={() => handleCopy(BASE_URL + ep.path, ep.path)}
              >
                {copied === ep.path ? <IconCheck size={13} /> : <IconCopy size={13} />}
                {copied === ep.path ? 'Copied!' : 'Copy URL'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
