import { IconCircleFilled, IconBrandGithub, IconLifebuoy } from "@tabler/icons-react";
import styles from "./footer-information.module.css";

export function FooterInformation() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copyright}>
        &copy; {new Date().getFullYear()} NexaOTP — Virtual SMS Platform
      </span>

      <div className={styles.status}>
        <IconCircleFilled size={8} className={styles.statusDot} />
        <span>API Operational</span>
      </div>

      <div className={styles.links}>
        <a href="#" className={styles.link}>
          <IconLifebuoy size={14} />
          Support
        </a>
        <a href="#" className={styles.link}>
          <IconBrandGithub size={14} />
          Documentation
        </a>
      </div>
    </footer>
  );
}
