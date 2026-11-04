import Link from "next/link";
import styles from "./FeatureDropdown.module.css";

const featureLinks = [
  ["Image & Screenshot Understanding", "/features/image-screenshot-understanding"],
  ["Order Management", "/features/order-management"],
  ["Lead Follow-Up", "/features/lead-follow-up"],
  ["Human Escalation", "/features/human-escalation"],
  ["Analytics & Reports", "/features/analytics-reports"],
  ["Multi-Channel Integration", "/features/multi-channel-integration"],
] as const;

export default function FeatureDropdown({ active = false }: { active?: boolean }) {
  return <details className={styles.dropdown}>
    <summary className={active ? styles.active : ""}>Features <span aria-hidden="true">⌄</span></summary>
    <div className={styles.menu} aria-label="Feature pages">
      <Link className={styles.overview} href="/features"><span>All Features</span><b>Overview</b></Link>
      {featureLinks.map(([label, href], index) => <Link href={href} key={href}><i aria-hidden="true">{index + 1}</i><span>{label}</span><b aria-hidden="true">›</b></Link>)}
    </div>
  </details>;
}
