import { Link } from 'react-router';
import styles from './footer-links.module.css';

interface FooterLinksProps {
  className?: string;
}

export function FooterLinks({ className }: FooterLinksProps) {
  return (
    <footer className={`${styles.footer} ${className ?? ''}`}>
      <div className={styles.inner}>
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} NexaOTP Virtual SMS Platform. All rights reserved.
        </p>
        <nav className={styles.links}>
          <Link to="#" className={styles.link}>Terms of Service</Link>
          <Link to="#" className={styles.link}>Privacy Policy</Link>
          <Link to="#" className={styles.link}>Contact Support</Link>
        </nav>
      </div>
    </footer>
  );
}
