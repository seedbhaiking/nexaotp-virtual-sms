import { IconHeartFilled } from "@tabler/icons-react";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        &copy; {new Date().getFullYear()} NexaOTP — Virtual SMS Platform
      </p>
      <div className={styles.links}>
        <a href="#" className={styles.link}>Support</a>
        <a href="#" className={styles.link}>Documentation</a>
        <a href="#" className={styles.link}>Terms</a>
      </div>
      <div className={styles.apiStatus}>
        <span className={styles.statusDot} />
        <span>API Operational</span>
      </div>
    </footer>
  );
}
