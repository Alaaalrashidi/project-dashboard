import { formatCost, formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { PersonName } from "./PersonName";
import { PhaseTrack } from "./PhaseTrack";
import { ProjectActions } from "./ProjectActions";
import { StatusBadge } from "./StatusBadge";
import styles from "./ProjectTable.module.css";

type Props = { language: Language; role: Role; projects: Project[] };

export function ProjectTable({ language, role, projects }: Props) {
  const { fields, dashboards } = getDictionary(language);
  const showSubmitter = role === "team_leader";

  return (
    <table className={styles.table}>
      <caption className="visuallyHidden">{dashboards[role].heading}</caption>
      <thead>
        <tr>
          <th scope="col">{fields.title}</th>
          <th scope="col">{fields.owner}</th>
          {showSubmitter && <th scope="col">{fields.submittedBy}</th>}
          <th scope="col">{fields.start}</th>
          <th scope="col">{fields.completion}</th>
          <th scope="col" className={styles.cost}>{fields.cost}</th>
          <th scope="col">{fields.phase}</th>
          <th scope="col">{fields.status}</th>
        </tr>
      </thead>
      <tbody>
        {projects.map((project) => (
          <tr key={project.id}>
            <th scope="row">
              {project.title[language]}
              {project.reviewComment && (
                <span className={styles.comment}>
                  {fields.comment}: <bdi>{project.reviewComment}</bdi>
                </span>
              )}
            </th>
            <td>{project.owner[language]}</td>
            {showSubmitter && (
              <td className={styles.name}>
                <PersonName name={project.submittedBy[language]} photo={project.submitterPhoto} />
              </td>
            )}
            <td className={styles.nowrap}>{formatDate(project.startDate, language)}</td>
            <td className={styles.nowrap}>{formatDate(project.completionDate, language)}</td>
            <td className={styles.cost}>{formatCost(project.cost, language)}</td>
            <td>
              <PhaseTrack phase={project.phase} language={language} />
            </td>
            <td>
              <StatusBadge status={project.status} language={language} />
              <ProjectActions language={language} role={role} project={project} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
