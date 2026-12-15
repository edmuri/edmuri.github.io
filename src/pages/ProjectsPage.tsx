import { useState } from "react";

import PageHeading from "../components/PageHeading";
import ProjectCard from "../components/ProjectCard";
import SubjectFilter, { type SubjectSelection } from "../components/SubjectFilter";
import { projects, projectSubjects } from "../data/projects";
import styles from "./ProjectsPage.module.css";

/**
 * ProjectsPage ("/projects")
 *
 * This is the only page with real state: which subject filter is active.
 * Filtering = keeping the projects whose subject matches the selection.
 */
export default function ProjectsPage() {
  // useState remembers the selection between renders. "all" shows everything.
  const [selected, setSelected] = useState<SubjectSelection>("all");

  const visibleProjects =
    selected === "all"
      ? projects
      : projects.filter((project) => project.subject === selected);

  return (
    <>
      <PageHeading title="Projects" label="Selected work" />

      <SubjectFilter
        subjects={projectSubjects}
        selected={selected}
        onChange={setSelected}
      />

      <div className={styles.grid}>
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
