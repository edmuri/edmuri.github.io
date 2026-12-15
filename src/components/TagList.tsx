import styles from "./TagList.module.css";

interface TagListProps {
  /** The tags to show, e.g. ["React", "TypeScript"]. */
  tags: string[];
}

/** TagList — outlined tech-stack tags. Used by experience rows and project cards. */
export default function TagList({ tags }: TagListProps) {
  return (
    <ul className={styles.list} aria-label="Tech stack">
      {tags.map((tag, index) => (
        // Index is part of the key because placeholder tags repeat ("[Tech]").
        <li key={`${tag}-${index}`} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
