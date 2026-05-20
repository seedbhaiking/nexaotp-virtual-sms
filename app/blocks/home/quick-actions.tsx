import { Link } from "react-router";
import { IconPhone, IconMessages, IconShield } from "@tabler/icons-react";
import styles from "./quick-actions.module.css";

const ACTIONS = [
  {
    to: "/get-number",
    label: "Get Number",
    description: "Acquire a virtual number",
    icon: <IconPhone size={22} />,
    variant: "primary",
  },
  {
    to: "/console",
    label: "OTP Console",
    description: "Monitor incoming messages",
    icon: <IconMessages size={22} />,
    variant: "secondary",
  },
  {
    to: "/admin",
    label: "Admin Panel",
    description: "System management",
    icon: <IconShield size={22} />,
    variant: "",
  },
] as const;

export function QuickActions() {
  return (
    <div className={styles.container}>
      {ACTIONS.map((action) => (
        <Link
          key={action.to}
          to={action.to}
          className={`${styles.actionCard} ${action.variant ? styles[action.variant as keyof typeof styles] : ""}`}
        >
          <div className={styles.iconWrap}>{action.icon}</div>
          <span>{action.label}</span>
        </Link>
      ))}
    </div>
  );
}
