import { getDictionary, type Language } from "@/lib/i18n";
import { phases, type Phase } from "@/lib/projects";
import styles from "./PhaseSelect.module.css";

export type PhaseChoice = Phase | "all";

type Props = {
  language: Language;
  value: PhaseChoice;
  onChange: (value: PhaseChoice) => void;
};

export function PhaseSelect({ language, value, onChange }: Props) {
  const text = getDictionary(language);

  return (
    <label className={styles.field}>
      {text.fields.phase}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as PhaseChoice)}
        className={styles.select}
      >
        <option value="all">{text.all}</option>
        {phases.map((phase) => (
          <option key={phase} value={phase}>
            {text.phases[phase]}
          </option>
        ))}
      </select>
    </label>
  );
}
