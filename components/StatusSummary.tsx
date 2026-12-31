import Link from "next/link";
import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { activeCost, groupByStatus } from "@/lib/status-groups";
import { Section } from "./Section";
import colors from "./StatusColor.module.css";
import styles from "./StatusSummary.module.css";

/** How many projects have each status, and what they cost together. */
export function StatusSummary({ language, projects }: { language: Language; projects: Project[] }) {
  const text = getDictionary(language);
  const groups = groupByStatus(projects);

  return (
    <Section
      title={text.summary.title}
      intro={`${text.projectCount}: ${projects.length} · ${text.activeCost}: ${formatCost(activeCost(projects), language)}`}
    >
      {/* The boxes below say the same in words. */}
      <div className={styles.bar} aria-hidden="true">
        {groups
          .filter(({ count }) => count > 0)
          .map(({ status, count }) => (
            <span
              key={status}
              title={`${text.statuses[status]}: ${count}`}
              className={`${styles.part} ${colors[status]}`}
              style={{ flexGrow: count }}
            />
          ))}
      </div>
      <ul className={styles.boxes}>
        {groups.map(({ status, count, share, cost }) => (
          <li key={status} className={styles.box}>
            <h3 className={styles.name}>
              <span aria-hidden="true" className={`${styles.mark} ${colors[status]}`} />
              {text.statuses[status]}
            </h3>
            <p className={styles.count}>{count}</p>
            <p className={styles.share}>
              {share}% {text.summary.ofProjects}
            </p>
            <p className={styles.cost}>{formatCost(cost, language)}</p>
            <Link href={`/projects?status=${status}`} className={styles.link}>
              {text.summary.see}
              <span className="visuallyHidden">: {text.statuses[status]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
