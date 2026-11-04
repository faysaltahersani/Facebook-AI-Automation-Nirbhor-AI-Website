import Link from "next/link";
import styles from "./FeatureDropdown.module.css";

const resourceLinks = [
  ["FAQ", "/faq"],
  ["Contact Us", "/contact"],
  ["Success Stories", "/success-stories"],
] as const;

export default function ResourceDropdown({ active = false }: { active?: boolean }) {
  return (
    <details className={styles.dropdown}>
      <summary className={active ? styles.active : ""}>
        Resources <span aria-hidden="true">⌄</span>
      </summary>
      <div className={styles.menu} aria-label="Resource pages">
        <Link className={styles.overview} href="/faq">
          <span>Help &amp; Resources</span>
          <b>24/7</b>
        </Link>
        {resourceLinks.map(([label, href], index) => (
          <Link href={href} key={href}>
            <i aria-hidden="true">{index + 1}</i>
            <span>{label}</span>
            <b aria-hidden="true">›</b>
          </Link>
        ))}
      </div>
    </details>
  );
}
