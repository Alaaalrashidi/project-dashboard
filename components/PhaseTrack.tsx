import { getDictionary, type Language } from "@/lib/i18n";
import { phases, type Phase } from "@/lib/projects";
import styles from "./PhaseTrack.module.css";

/** Phase name with a bar showing how far along the five phases the project is. */
export function PhaseTrack({ phase, language }: { phase: Phase; language: Language }) {
  const position = phases.indexOf(phase);
  const isCompleted = phase === "completed";

  return (
    <div className={styles.track}>
      <span className={styles.name}>{getDictionary(language).phases[phase]}</span>
      <span className={styles.steps} aria-hidden="true">
        {phases.map((step, index) => {
          const state =
            index < position || isCompleted ? styles.done : index === position ? styles.current : "";
          return <span key={step} className={`${styles.step} ${state}`} />;
        })}
      </span>
    </div>
  );
}
