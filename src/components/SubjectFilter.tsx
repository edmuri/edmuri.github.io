import type { ProjectSubject } from "../types";
import styles from "./SubjectFilter.module.css";

/** "all" means no filtering. Otherwise one of the project subjects. */
export type SubjectSelection = ProjectSubject | "all";

interface SubjectFilterProps {
  /** Subjects to show as buttons (the "All" button is added automatically). */
  subjects: ProjectSubject[];
  /** Which button is currently active. */
  selected: SubjectSelection;
  /** Called with the new selection when a button is clicked. */
  onChange: (next: SubjectSelection) => void;
}

/**
 * SubjectFilter — the row of filter buttons above the project grid.
 *
 * This is a "controlled" component: it owns no state. The page (ProjectsPage)
 * keeps the selected subject in useState and passes it down, which keeps the
 * filtering logic in one place.
 */
export default function SubjectFilter({ subjects, selected, onChange }: SubjectFilterProps) {
  const options: SubjectSelection[] = ["all", ...subjects];

  return (
    <div className={styles.bar} role="group" aria-label="Filter projects by subject">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          // aria-pressed tells screen readers which filter is on.
          aria-pressed={selected === option}
          className={selected === option ? `${styles.button} ${styles.active}` : styles.button}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
