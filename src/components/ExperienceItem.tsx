import type { ExperienceEntry } from "../types";
import Disclosure from "./Disclosure";
import TagList from "./TagList";
import styles from "./ExperienceItem.module.css";

interface ExperienceItemProps {
  entry: ExperienceEntry;
}

/**
 * ExperienceItem — one expandable role.
 *
 * Collapsed:  dates | title + organization | tech stack tags
 * Expanded:   description paragraph + key achievements bullets
 *
 * The expand/collapse behavior itself lives in <Disclosure />.
 */
export default function ExperienceItem({ entry }: ExperienceItemProps) {
  // "PwC · Chicago, Illinois" — the location is optional.
  const orgLine = entry.location
    ? `${entry.organization} · ${entry.location}`
    : entry.organization;

  return (
    <Disclosure
      summary={
        <>
          <span className={styles.dates}>{entry.dates}</span>
          <span className={styles.main}>
            <span className={styles.title}>{entry.title}</span>
            <span className={styles.org}>{orgLine}</span>
          </span>

        </>
      }
    >
      <p className={styles.description}>{entry.description}</p>
      <TagList tags={entry.techStack} />
      <div>
        <h3 className={styles.subheading}>Key achievements</h3>
        <ul className={styles.achievements}>
          {entry.achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </div>
    </Disclosure>
  );
}
