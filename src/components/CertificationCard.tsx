import type { Certification } from "../types";
import styles from "./CertificationCard.module.css";

interface CertificationCardProps {
  certification: Certification;
}

/**
 * CertificationCard — display only. It is a <div>, not a link or button, on
 * purpose: certifications do not open anything.
 */
export default function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.name}>{certification.name}</span>
      <span className={styles.meta}>
        {certification.issuer} · {certification.year}
      </span>
    </div>
  );
}
