import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import buttons from "./Button.module.css";
import styles from "./ReviewForm.module.css";

/** What an engineer can do with their own project. The database checks it again. */
export function ProjectOwnerActions({ language, id }: { language: Language; id: string }) {
  const text = getDictionary(language).actions;

  return (
    <div className={`${styles.form} ${styles.row}`}>
      <Link href={`/projects/${id}/edit`} className={buttons.button}>
        {text.edit}
      </Link>
      <Link
        href={`/projects/${id}/cancel`}
        className={`${buttons.button} ${buttons.dangerOutline}`}
      >
        {text.cancel}
      </Link>
    </div>
  );
}
