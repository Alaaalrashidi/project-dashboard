import Link from "next/link";
import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { PersonName } from "./PersonName";
import { StatusBadge } from "./StatusBadge";
import styles from "./ProjectRow.module.css";

type Props = {
  language: Language;
  role: Role;
  project: Project;
  /** Also show what the Team Leader wrote. */
  showComment?: boolean;
};

/** One project in a list. The whole row opens the project's own page. */
export function ProjectRow({ language, role, project, showComment = false }: Props) {
  const text = getDictionary(language);

  return (
    <li className={styles.row}>
      <div className={styles.main}>
        <h3 className={styles.title}>
          <Link href={`/projects/${project.id}`} className={styles.link}>
            {project.title[language]}
          </Link>
        </h3>
        <p className={styles.about}>
          {project.owner[language]} · {text.phases[project.phase]}
        </p>
        {showComment && project.reviewComment && (
          <p className={styles.comment}>
            {text.fields.comment}: <bdi>{project.reviewComment}</bdi>
          </p>
        )}
      </div>
      {role === "team_leader" && (
        <div className={styles.person}>
          <PersonName name={project.submittedBy[language]} photo={project.submitterPhoto} />
        </div>
      )}
      <div className={styles.cost}>{formatCost(project.cost, language)}</div>
      <div className={styles.status}>
        <StatusBadge status={project.status} language={language} />
      </div>
    </li>
  );
}
