import type { Degree } from "../types";
import Disclosure from "./Disclosure";
import styles from "./DegreeItem.module.css";

interface DegreeItemProps {
  degree: Degree;
}

/**
 * DegreeItem — one expandable degree.
 *
 * Collapsed:  graduation year | degree title + school
 * Expanded:   a table of Course / When / Languages
 */
export default function DegreeItem({ degree }: DegreeItemProps) {
  return (
    <Disclosure
      summary={
        <>
          <span className={styles.year}>{degree.year}</span>
          <span className={styles.main}>
            <span className={styles.title}>{degree.title}</span>
            <span className={styles.school}>
              {degree.school} · {degree.location}
            </span>
          </span>
        </>
      }
    >
      {/* A real <table> is the correct element for rows and columns of data. */}
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Course</th>
              <th scope="col">When</th>
              <th scope="col">Languages</th>
            </tr>
          </thead>
          <tbody>
            {degree.courses.map((course, index) => (
              <tr key={`${course.name}-${index}`}>
                <td className={styles.courseName}>{course.name}</td>
                <td className={styles.term}>{course.term}</td>
                <td>{course.languages.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Disclosure>
  );
}
