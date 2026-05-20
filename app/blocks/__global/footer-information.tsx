import { IconCircleFilled, IconHeadset, IconKey } from "@tabler/icons-react";
import { Link } from "react-router";
import styles from "./footer-information.module.css";

export function FooterInformation() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copyright}>
        &copy; {new Date().getFullYear()} Seed Bhai — Virtual SMS Platform
      </span>

      <div className={styles.status}>
        <IconCircleFilled size={8} className={styles.statusDot} />
        <span>API Operational</span>
      </div>

      <div className={styles.links}>
        <Link to="/support" className={styles.link}>
          <IconHeadset size={13} />
          Support
        </Link>
        <Link to="/api-access" className={styles.link}>
          <IconKey size={13} />
          API Docs
        </Link>
      </div>
    </footer>
  );
}
