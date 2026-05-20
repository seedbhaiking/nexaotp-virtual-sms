import { Link } from "react-router";
import {
  IconPhone,
  IconMessages,
  IconShieldCheck,
  IconRefresh,
} from "@tabler/icons-react";
import styles from "./quick-actions-section.module.css";

const ACTIONS = [
  {
    to: "/get-number/1",
    label: "Get Number",
    description: "Obtain a new virtual number",
    icon: IconPhone,
    variant: "primary" as const,
  },
  {
    to: "/console/1",
    label: "OTP Console",
    description: "View incoming OTP messages",
    icon: IconMessages,
    variant: "secondary" as const,
  },
  {
    to: "/admin",
    label: "Admin Panel",
    description: "System management & settings",
    icon: IconShieldCheck,
    variant: "accent" as const,
  },
  {
    to: "/summary",
    label: "Summary",
    description: "View performance overview",
    icon: IconRefresh,
    variant: "default" as const,
  },
];

export function QuickActionsSection() {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>Quick Actions</h2>
      <div className={styles.grid}>
        {ACTIONS.map(({ to, label, description, icon: Icon, variant }) => (
          <Link key={to + label} to={to} className={`${styles.card} ${styles[variant]}`}>
            <div className={styles.iconWrap}>
              <Icon size={22} />
            </div>
            <div className={styles.text}>
              <span className={styles.label}>{label}</span>
              <span className={styles.desc}>{description}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
