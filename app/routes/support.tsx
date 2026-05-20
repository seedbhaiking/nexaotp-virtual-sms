import { useState } from "react";
import { IconHeadset, IconMail, IconBrandTelegram, IconSend, IconCheck } from "@tabler/icons-react";
import styles from "./support.module.css";

const FAQS = [
  { q: 'How do I get a virtual number?', a: 'Navigate to Get Number 1, 2, or 3, select your target service and country, then click "Get Number". The system will allocate a number instantly.' },
  { q: 'How long does a number last?', a: 'Numbers are active for 30 minutes by default. If an OTP is received, you can extend the session or release the number.' },
  { q: 'What if no OTP arrives?', a: 'If no OTP arrives within the lease window, the number is automatically released and you are not charged for the failed attempt.' },
  { q: 'Which engines should I use?', a: 'Engine 1 offers the broadest range and fastest allocation. Engine 2 specializes in premium services. Engine 3 targets niche operators.' },
  { q: 'Can I use the API directly?', a: 'Yes! Visit the API Access page to generate your X-API-Key and integrate with your bots or scripts using our REST endpoints.' },
];

export default function SupportPage() {
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setSent(true);
    setMsg('');
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerIcon}>
          <IconHeadset size={24} />
        </div>
        <div>
          <h1 className={styles.title}>Support</h1>
          <p className={styles.subtitle}>We are here to help — response within 24 hours</p>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.left}>
          <div className={styles.contactCard}>
            <h2 className={styles.sectionTitle}>Contact Us</h2>
            {sent ? (
              <div className={styles.successMsg}>
                <IconCheck size={20} />
                Message sent! We will get back to you soon.
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSend}>
                <textarea
                  className={styles.textarea}
                  placeholder="Describe your issue..."
                  rows={5}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                />
                <button type="submit" className={styles.sendBtn}>
                  <IconSend size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className={styles.channelsCard}>
            <h2 className={styles.sectionTitle}>Other Channels</h2>
            <div className={styles.channels}>
              <a href="mailto:support@seedbhai.com" className={styles.channel}>
                <IconMail size={20} />
                <div>
                  <div className={styles.channelName}>Email</div>
                  <div className={styles.channelVal}>support@seedbhai.com</div>
                </div>
              </a>
              <a href="#" className={styles.channel}>
                <IconBrandTelegram size={20} className={styles.tgIcon} />
                <div>
                  <div className={styles.channelName}>Telegram</div>
                  <div className={styles.channelVal}>@SeedBhaiSupport</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.faqCard}>
            <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
            <div className={styles.faqs}>
              {FAQS.map((faq, i) => (
                <FaqItem key={i} q={faq.q} a={faq.a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <button className={styles.faqQ} onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <span className={`${styles.faqArrow} ${open ? styles.open : ''}`}>›</span>
      </button>
      {open && <div className={styles.faqA}>{a}</div>}
    </div>
  );
}
