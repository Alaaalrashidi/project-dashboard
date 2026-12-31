import Link from "next/link";
import { formatCost } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { activeCost, groupByStatus } from "@/lib/status-groups";
import { Section } from "./Section";
import colors from "./StatusColor.module.css";
import styles from "./StatusRing.module.css";

/** Space between two slices, in degrees. */
const GAP = 2;

/** An engineer's projects by status, as a ring with the total in the middle. */
export function StatusRing({ language, projects }: { language: Language; projects: Project[] }) {
  if (projects.length === 0) return null;
  const text = getDictionary(language);
  const groups = groupByStatus(projects);
  const filled = groups.filter(({ count }) => count > 0);
  const degrees = (count: number) => (count / projects.length) * 360;

  return (
    <Section
      title={text.summary.ownTitle}
      intro={`${text.activeCost}: ${formatCost(activeCost(projects), language)}`}
    >
      <div className={styles.card}>
        <div className={styles.ring}>
          {/* The list beside the ring says the same in words. */}
          <svg viewBox="0 0 200 200" aria-hidden="true" className={styles.chart}>
            {filled.map(({ status, count }, index) => {
              const start = filled
                .slice(0, index)
                .reduce((sum, earlier) => sum + degrees(earlier.count), 0);
              const length = filled.length === 1 ? 360 : degrees(count) - GAP;
              return (
                <circle
                  key={status}
                  cx="100"
                  cy="100"
                  r="78"
                  pathLength="360"
                  strokeDasharray={`${length} ${360 - length}`}
                  transform={`rotate(${start - 90} 100 100)`}
                  className={`${styles.slice} ${colors[status]}`}
                >
                  <title>{`${text.statuses[status]}: ${count}`}</title>
                </circle>
              );
            })}
          </svg>
          <p className={styles.middle}>
            <span className={styles.total}>{projects.length}</span>
            <span className={styles.label}>{text.projectCount}</span>
          </p>
        </div>
        <ul className={styles.list}>
          {groups.map(({ status, count, share }) => (
            <li key={status} className={styles.row}>
              <Link href={`/projects?status=${status}`} className={styles.link}>
                <span aria-hidden="true" className={`${styles.mark} ${colors[status]}`} />
                {text.statuses[status]}
              </Link>
              <span className={styles.count}>{count}</span>
              <span className={styles.share}>{share}%</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
