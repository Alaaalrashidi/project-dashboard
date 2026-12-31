import { getDictionary, type Language } from "@/lib/i18n";
import { statuses, type Project, type ProjectStatus } from "@/lib/projects";
import styles from "./StatusFilter.module.css";

export type StatusChoice = ProjectStatus | "all";

type Props = {
  language: Language;
  projects: Project[];
  value: StatusChoice;
  onChange: (value: StatusChoice) => void;
};

export function StatusFilter({ language, projects, value, onChange }: Props) {
  const text = getDictionary(language);
  const choices: StatusChoice[] = ["all", ...statuses];

  return (
    <div role="group" aria-label={text.statusFilter} className={styles.group}>
      {choices.map((choice) => (
        <button
          key={choice}
          type="button"
          aria-pressed={choice === value}
          onClick={() => onChange(choice)}
          className={styles.choice}
        >
          {choice === "all" ? text.all : text.statuses[choice]}{" "}
          <span className={styles.count}>
            {choice === "all"
              ? projects.length
              : projects.filter((project) => project.status === choice).length}
          </span>
        </button>
      ))}
    </div>
  );
}
