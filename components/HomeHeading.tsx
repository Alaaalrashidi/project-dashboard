import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { ButtonLink } from "./ButtonLink";
import { Field } from "./Field";
import styles from "./HomeHeading.module.css";

type Props = {
  language: Language;
  name: string;
  role: Role;
  /** Null hides the totals. */
  projects: Project[] | null;
};

/** Greets the person by name, with the totals of the projects they can see. */
export function HomeHeading({ language, name, role, projects }: Props) {
  const text = getDictionary(language);
  const active = projects?.filter((project) => project.status !== "cancelled") ?? [];
  const totalCost = active.reduce((sum, project) => sum + project.cost, 0);

  return (
    <div className={styles.heading}>
      <div className={styles.person}>
        <h1 className={styles.title}>
          {text.home.greeting} <bdi>{name}</bdi>
        </h1>
        <p className={styles.intro}>{text.roles[role]}</p>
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
