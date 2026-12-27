import { getDictionary, type Language } from "@/lib/i18n";
import { phases, type Phase, type Project } from "@/lib/projects";
import styles from "./PhaseFilter.module.css";

export type PhaseChoice = Phase | "all";

type Props = {
  language: Language;
  projects: Project[];
  value: PhaseChoice;
  onChange: (value: PhaseChoice) => void;
};

export function PhaseFilter({ language, projects, value, onChange }: Props) {
  const text = getDictionary(language);
  const choices: PhaseChoice[] = ["all", ...phases];

  return (
    <div role="group" aria-label={text.filterLabel} className={styles.group}>
      {choices.map((choice) => (
        <button
          key={choice}
          type="button"
          aria-pressed={choice === value}
          onClick={() => onChange(choice)}
          className={styles.choice}
        >
          {choice === "all" ? text.allPhases : text.phases[choice]}{" "}
          <span className={styles.count}>
            {choice === "all"
              ? projects.length
              : projects.filter((project) => project.phase === choice).length}
          </span>
        </button>
      ))}
    </div>
  );
}
