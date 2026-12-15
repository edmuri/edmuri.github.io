import type { Project } from "../types";
import TagList from "./TagList";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

/**
 * ProjectCard — a static summary card (it does NOT expand).
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h2 className={styles.name}>{project.name}</h2>
        <span className={styles.subject}>{project.subject}</span>
      </div>

      <p className={styles.description}>{project.description}</p>

      <TagList tags={project.techStack} />

      <div className={styles.links}>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
        {/* The Live button only renders when the project has a live URL. */}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live ↗
          </a>
        )}
      </div>
    </article>
  );
}
