import Link from "next/link";
import styles from "./SiteFooter.module.css";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Privacy Policy", href: "/privacy-policy" },
] as const;

export default function SiteFooter() {
  return (
    <div className={styles.footerWrap}>
      <footer className={styles.footer}>
        <Link className={styles.logo} href="/" aria-label="Nirbhor AI home">
          <span className={styles.logoMark} aria-hidden="true">
            <i />
            <i />
          </span>
          <span>
            <b>Nirbhor AI</b>
            <small>AI Sales Agent for Social Commerce</small>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link key={`${item.label}-${item.href}`} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a className={styles.contactLink} href="mailto:info@deshit-bd.com">
          <span aria-hidden="true">✉</span>
          <span>info@deshit-bd.com</span>
        </a>

        <a className={styles.contactLink} href="https://wa.me/8801537570379">
          <span aria-hidden="true">◔</span>
          <span>01537570379</span>
        </a>

        <div className={styles.credit}>
          <small>Design &amp; Development by</small>
          <b>
            <i aria-hidden="true">D</i>DeshIT-BD
          </b>
        </div>
      </footer>
    </div>
  );
}
