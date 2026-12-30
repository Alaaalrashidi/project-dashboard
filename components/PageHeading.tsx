import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { ButtonLink } from "./ButtonLink";
import { Field } from "./Field";
import styles from "./PageHeading.module.css";

type Props = {
  language: Language;
  role: Role;
  /** Leave out when the projects could not be loaded, to hide the totals. */
  projects?: Project[];
};

export function PageHeading({ language, role, projects }: Props) {
  const text = getDictionary(language);
  const active = projects?.filter((project) => project.status !== "cancelled") ?? [];
  const totalCost = active.reduce((sum, project) => sum + project.cost, 0);

  return (
    <div className={styles.heading}>
      <div>
        <h1 className={styles.title}>{text.dashboards[role].heading}</h1>
        <p className={styles.intro}>{text.dashboards[role].intro}</p>
        {role === "engineer" && (
          <div className={styles.action}>
            <ButtonLink href="/submit">{text.submit.link}</ButtonLink>
          </div>
        )}
      </div>
      {projects && (
        <dl className={styles.totals}>
          <Field label={text.projectCount}>
            <span className={styles.total}>{projects.length}</span>
          </Field>
          <Field label={text.statuses.pending}>
            <span className={styles.total}>
              {projects.filter((project) => project.status === "pending").length}
            </span>
          </Field>
          <Field label={active.length < projects.length ? text.activeCost : text.totalCost}>
            <span className={styles.total}>{formatCost(totalCost, language)}</span>
          </Field>
        </dl>
      )}
    </div>
  );
}
