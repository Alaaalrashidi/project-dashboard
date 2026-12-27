import { formatCost, formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { PhaseTrack } from "./PhaseTrack";
import styles from "./ProjectTable.module.css";

export function ProjectTable({ language, projects }: { language: Language; projects: Project[] }) {
  const { fields, heading } = getDictionary(language);

  return (
    <table className={styles.table}>
      <caption className="visuallyHidden">{heading}</caption>
      <thead>
        <tr>
          <th scope="col">{fields.title}</th>
          <th scope="col">{fields.owner}</th>
          <th scope="col">{fields.submittedBy}</th>
          <th scope="col">{fields.start}</th>
          <th scope="col">{fields.completion}</th>
          <th scope="col" className={styles.cost}>{fields.cost}</th>
          <th scope="col">{fields.phase}</th>
        </tr>
      </thead>
      <tbody>
        {projects.map((project) => (
          <tr key={project.id}>
            <th scope="row">{project.title[language]}</th>
            <td>{project.owner[language]}</td>
            <td className={styles.nowrap}>{project.submittedBy[language]}</td>
            <td className={styles.nowrap}>{formatDate(project.startDate, language)}</td>
            <td className={styles.nowrap}>{formatDate(project.completionDate, language)}</td>
            <td className={styles.cost}>{formatCost(project.cost, language)}</td>
            <td>
              <PhaseTrack phase={project.phase} language={language} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
