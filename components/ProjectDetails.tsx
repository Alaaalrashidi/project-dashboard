import { formatCost, formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { Field } from "./Field";
import { PersonName } from "./PersonName";
import { PhaseTrack } from "./PhaseTrack";
import styles from "./ProjectDetails.module.css";

type Props = { language: Language; project: Project; showSubmitter: boolean };

/** Everything about one project, with the Team Leader's comment first. */
export function ProjectDetails({ language, project, showSubmitter }: Props) {
  const { fields } = getDictionary(language);

  return (
    <dl className={styles.details}>
      {project.reviewComment && (
        <Field className={`${styles.full} ${styles.comment}`} label={fields.comment}>
          <bdi>{project.reviewComment}</bdi>
        </Field>
      )}
      <Field className={styles.full} label={fields.phase}>
        <PhaseTrack phase={project.phase} language={language} />
      </Field>
      <Field label={fields.owner}>{project.owner[language]}</Field>
      <Field label={fields.cost}>
        <strong className={styles.cost}>{formatCost(project.cost, language)}</strong>
      </Field>
      <Field label={fields.start}>{formatDate(project.startDate, language)}</Field>
      <Field label={fields.completion}>{formatDate(project.completionDate, language)}</Field>
      {showSubmitter && (
        <Field className={styles.full} label={fields.submittedBy}>
          <PersonName name={project.submittedBy[language]} photo={project.submitterPhoto} />
        </Field>
      )}
    </dl>
  );
}
