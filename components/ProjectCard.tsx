import { formatCost, formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { Field } from "./Field";
import { PhaseTrack } from "./PhaseTrack";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ language, project }: { language: Language; project: Project }) {
  const { fields } = getDictionary(language);

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>{project.title[language]}</h2>
      <dl className={styles.details}>
        <Field className={styles.full} label={fields.phase}>
          <PhaseTrack phase={project.phase} language={language} />
        </Field>
        <Field label={fields.start}>{formatDate(project.startDate, language)}</Field>
        <Field label={fields.completion}>{formatDate(project.completionDate, language)}</Field>
        <Field label={fields.owner}>{project.owner[language]}</Field>
        <Field label={fields.submittedBy}>{project.submittedBy[language]}</Field>
        <Field className={styles.full} label={fields.cost}>
          <strong className={styles.cost}>{formatCost(project.cost, language)}</strong>
        </Field>
      </dl>
    </article>
  );
}
