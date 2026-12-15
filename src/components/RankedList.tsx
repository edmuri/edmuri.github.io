import type { RankedItem } from "../types";
import styles from "./RankedList.module.css";

interface RankedListProps {
  items: RankedItem[];
}

/**
 * RankedList — numbered text list (Top video games).
 */
export default function RankedList({ items }: RankedListProps) {
  return (
    <ol className={styles.list}>
      {items.map((item, index) => (
        <li key={item.id} className={styles.row}>
          <span className={styles.rank} aria-hidden="true">
            {index + 1}
          </span>
          <span className={styles.title}>{item.title}</span>
          <span className={styles.meta}>{item.meta}</span>
        </li>
      ))}
    </ol>
  );
}
