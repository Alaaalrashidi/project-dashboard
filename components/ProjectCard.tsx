import { formatCost, formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { Field } from "./Field";
import { PersonName } from "./PersonName";
import { PhaseTrack } from "./PhaseTrack";
import { StatusBadge } from "./StatusBadge";
import styles from "./ProjectCard.module.css";

type Props = {
  language: Language;
  project: Project;
  showSubmitter: boolean;
  /** Links shown at the bottom of the card. */
  children?: React.ReactNode;
};

export function ProjectCard({ language, project, showSubmitter, children }: Props) {
  const { fields } = getDictionary(language);

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h2 className={styles.title}>{project.title[language]}</h2>
        <StatusBadge status={project.status} language={language} />
      </div>
      <dl className={styles.details}>
        {project.reviewComment && (
          <Field className={`${styles.full} ${styles.comment}`} label={fields.comment}>
            <bdi>{project.reviewComment}</bdi>
          </Field>
        )}
        <Field className={styles.full} label={fields.phase}>
          <PhaseTrack phase={project.phase} language={language} />
        </Field>
        <Field label={fields.start}>{formatDate(project.startDate, language)}</Field>
        <Field label={fields.completion}>{formatDate(project.completionDate, language)}</Field>
        <Field label={fields.owner}>{project.owner[language]}</Field>
        {showSubmitter && (
          <Field label={fields.submittedBy}>
            <PersonName name={project.submittedBy[language]} photo={project.submitterPhoto} />
          </Field>
        )}
        <Field className={styles.full} label={fields.cost}>
          <strong className={styles.cost}>{formatCost(project.cost, language)}</strong>
        </Field>
      </dl>
      {children}
    </article>
  );
}
