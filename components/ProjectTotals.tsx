import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { Field } from "./Field";
import styles from "./ProjectTotals.module.css";

/** An engineer's totals. The Team Leader gets StatusSummary instead. */
export function ProjectTotals({ language, projects }: { language: Language; projects: Project[] }) {
  const text = getDictionary(language);
  const active = projects.filter((project) => project.status !== "cancelled");
  const totalCost = active.reduce((sum, project) => sum + project.cost, 0);

  return (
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
  );
}
