import { Link } from "react-router";
import { IconDeviceMobile, IconBolt } from "@tabler/icons-react";
import styles from "./empty-state.module.css";

export function EmptyState() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.icon}>
        <IconDeviceMobile size={36} />
      </div>
      <h3 className={styles.title}>No number allocated</h3>
      <p className={styles.desc}>Get a number to start receiving OTPs</p>
      <Link to="/get-number" className={styles.btn}>
        <IconBolt size={16} />
        Get a Number
      </Link>
    </div>
  );
}
