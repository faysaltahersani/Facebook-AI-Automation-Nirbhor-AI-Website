import Link from "next/link";
import styles from "./FeatureDropdown.module.css";

const solutionLinks = [
  ["By Business Goal", "/solutions"],
  ["By Industry", "/solutions/by-industry"],
  ["By Channel", "/solutions/by-channel"],
] as const;

export default function SolutionDropdown({ active = false }: { active?: boolean }) {
  return (
    <details className={styles.dropdown}>
      <summary className={active ? styles.active : ""}>
        Solutions <span aria-hidden="true">⌄</span>
      </summary>
      <div className={styles.menu} aria-label="Solution pages">
        <Link className={styles.overview} href="/solutions">
          <span>All Solutions</span>
          <b>Overview</b>
        </Link>
        {solutionLinks.map(([label, href], index) => (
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
