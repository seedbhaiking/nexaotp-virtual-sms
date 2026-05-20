import { Link } from "react-router";
import { IconPhone, IconMessages, IconShield } from "@tabler/icons-react";
import styles from "./quick-action-buttons.module.css";

interface QuickActionButtonsProps {
  isAdmin?: boolean;
}

export function QuickActionButtons({ isAdmin = false }: QuickActionButtonsProps) {
  return (
    <div className={styles.wrapper}>
      <Link to="/get-number" className={styles.btnPrimary}>
        <IconPhone size={20} />
        Get Number
      </Link>
      <Link to="/console" className={styles.btnSecondary}>
        <IconMessages size={20} />
        OTP Console
      </Link>
      {isAdmin && (
        <Link to="/admin" className={styles.btnAdmin}>
          <IconShield size={20} />
          Admin Panel
        </Link>
      )}
    </div>
  );
}
