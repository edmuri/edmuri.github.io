import type { ReactNode } from "react";

import styles from "./Disclosure.module.css";

interface DisclosureProps {
  /** Always-visible row content (dates, title, tags...). */
  summary: ReactNode;
  /** Content revealed when the row is opened. */
  children: ReactNode;
}

/**
 * Disclosure — a click-to-expand row, shared by Experience and Education.
 *
 * It wraps the browser's native <details>/<summary> elements, so we get
 * keyboard support (Tab, Enter, Space), screen-reader support and open/close
 * state for free, with no useState needed. The +/− icon is drawn in CSS and
 * flips automatically via the [open] attribute (see Disclosure.module.css).
 */
export default function Disclosure({ summary, children }: DisclosureProps) {
  return (
    <details className={styles.item}>
      <summary className={styles.summary}>
        {summary}
        {/* aria-hidden: the icon is decoration; <details> already announces state */}
        <span className={styles.toggle} aria-hidden="true" />
      </summary>
      <div className={styles.panel}>{children}</div>
    </details>
  );
}
