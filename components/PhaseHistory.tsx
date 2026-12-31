import { formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { PhaseStart } from "@/lib/projects";
import { Section } from "./Section";
import styles from "./PhaseHistory.module.css";

/** Each phase the project entered and when, oldest first. */
export function PhaseHistory({ language, history }: { language: Language; history: PhaseStart[] }) {
  const text = getDictionary(language);

  return (
    <Section title={text.phaseHistory}>
      <ol className={styles.list}>
        {history.map(({ phase, startedOn }, index) => (
          <li key={index} className={styles.step}>
            <span className={styles.phase}>{text.phases[phase]}</span>
            <span className={styles.date}>{formatDate(startedOn, language)}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
