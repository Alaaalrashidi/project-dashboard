import { getDictionary, type Language } from "@/lib/i18n";
import type { ProjectStatus } from "@/lib/projects";
import styles from "./StatusBadge.module.css";

export function StatusBadge({ status, language }: { status: ProjectStatus; language: Language }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      {getDictionary(language).statuses[status]}
    </span>
  );
}
