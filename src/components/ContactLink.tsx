import type { ContactLinkData } from "../types";
import styles from "./ContactLink.module.css";

/** ContactLink — a square badge ("GH", "in", "@") plus the link text. */
export default function ContactLink({ badge, label, href }: ContactLinkData) {
  // mailto: links open in the same tab; web links open a new one safely.
  const isExternal = href.startsWith("http");

  return (
    <a
      className={styles.link}
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className={styles.badge} aria-hidden="true">
        {badge}
      </span>
      <span className={styles.label}>{label}</span>
    </a>
  );
}
