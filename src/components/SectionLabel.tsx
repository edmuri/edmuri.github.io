import styles from "./SectionLabel.module.css";

interface SectionLabelProps {
  children: string;
  /** Adds extra space above (used between stacked sections). */
  spaced?: boolean;
}

/** SectionLabel — the small grey caps label above a group ("WORK", "CERTIFICATIONS"). */
export default function SectionLabel({ children, spaced = false }: SectionLabelProps) {
  return <h2 className={spaced ? `${styles.label} ${styles.spaced}` : styles.label}>{children}</h2>;
}
