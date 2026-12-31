import Link from "next/link";
import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import { statuses, type Project } from "@/lib/projects";
import { Section } from "./Section";
import styles from "./StatusSummary.module.css";

const sumCost = (projects: Project[]) => projects.reduce((sum, project) => sum + project.cost, 0);

/** How many projects have each status, and what they cost together. */
export function StatusSummary({ language, projects }: { language: Language; projects: Project[] }) {
  const text = getDictionary(language);
  const cost = sumCost(projects.filter((project) => project.status !== "cancelled"));
  const groups = statuses.map((status) => {
    const found = projects.filter((project) => project.status === status);
    const share = projects.length ? Math.round((found.length / projects.length) * 100) : 0;
    return { status, count: found.length, share, cost: sumCost(found) };
  });

  return (
    <Section
      title={text.summary.title}
      intro={`${text.projectCount}: ${projects.length} · ${text.activeCost}: ${formatCost(cost, language)}`}
    >
      {/* The boxes below say the same in words. */}
      <div className={styles.bar} aria-hidden="true">
        {groups
          .filter(({ count }) => count > 0)
          .map(({ status, count }) => (
            <span
              key={status}
              title={`${text.statuses[status]}: ${count}`}
              className={`${styles.part} ${styles[status]}`}
              style={{ flexGrow: count }}
            />
          ))}
      </div>
      <ul className={styles.boxes}>
        {groups.map(({ status, count, share, cost: groupCost }) => (
          <li key={status} className={styles.box}>
            <h3 className={styles.name}>
              <span aria-hidden="true" className={`${styles.mark} ${styles[status]}`} />
              {text.statuses[status]}
            </h3>
            <p className={styles.count}>{count}</p>
            <p className={styles.share}>
              {share}% {text.summary.ofProjects}
            </p>
            <p className={styles.cost}>{formatCost(groupCost, language)}</p>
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
