import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { ButtonLink } from "./ButtonLink";
import { Field } from "./Field";
import styles from "./PageHeading.module.css";

type Props = {
  language: Language;
  /** Leave out when the projects could not be loaded, to hide the totals. */
  projects?: Project[];
};

export function PageHeading({ language, projects }: Props) {
  const text = getDictionary(language);

  return (
    <div className={styles.heading}>
      <div>
        <h1 className={styles.title}>{text.heading}</h1>
        <p className={styles.intro}>{text.intro}</p>
        <div className={styles.action}>
          <ButtonLink href="/submit">{text.submit.link}</ButtonLink>
        </div>
      </div>
      {projects && (
        <dl className={styles.totals}>
          <Field label={text.projectCount}>
            <span className={styles.total}>{projects.length}</span>
          </Field>
          <Field label={text.totalCost}>
            <span className={styles.total}>
              {formatCost(
                projects.reduce((sum, project) => sum + project.cost, 0),
                language,
              )}
            </span>
          </Field>
        </dl>
      )}
    </div>
  );
}
