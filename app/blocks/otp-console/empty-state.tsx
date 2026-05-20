import { Link } from "react-router";
import { IconDeviceMobileOff, IconBolt } from "@tabler/icons-react";
import styles from "./empty-state.module.css";

export function EmptyState() {
  return (
    <div className={styles.wrap}>
      <div className={styles.icon}><IconDeviceMobileOff size={28} /></div>
      <p className={styles.title}>No number allocated</p>
      <p className={styles.desc}>Get a number to start receiving OTPs</p>
      <Link to="/get-number" className={styles.btn}>
        <IconBolt size={16} />
        Get a Number
      </Link>
    </div>
  );
}
