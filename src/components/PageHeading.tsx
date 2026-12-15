import styles from "./PageHeading.module.css";

interface PageHeadingProps {
  /** The big page title, e.g. "Experience". */
  title: string;
  /** Small grey label on the right, e.g. "WORK + LEADERSHIP". */
  label?: string;
}

/**
 * PageHeading — the title row used at the top of every inner page.
 * Using one component keeps the title size identical across pages.
 */
export default function PageHeading({ title, label }: PageHeadingProps) {
  return (
    <div className={styles.row}>
      <h1 className={styles.title}>{title}</h1>
      {label && <p className={styles.label}>{label}</p>}
    </div>
  );
}
