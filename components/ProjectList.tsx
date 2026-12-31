import type { Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { ProjectRow } from "./ProjectRow";
import styles from "./ProjectList.module.css";

type Props = { language: Language; role: Role; projects: Project[]; showComments?: boolean };

export function ProjectList({ language, role, projects, showComments }: Props) {
  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <ProjectRow
          key={project.id}
          language={language}
          role={role}
          project={project}
          showComment={showComments}
        />
      ))}
    </ul>
  );
}
