"use client";

import Link from "next/link";
import { useActionState } from "react";
import { cancelProject } from "@/lib/project-actions";
import { getDictionary, type Language } from "@/lib/i18n";
import { Notice } from "./Notice";
import buttons from "./Button.module.css";
import styles from "./ReviewForm.module.css";

export function CancelProjectForm({ language, id }: { language: Language; id: string }) {
  const [state, action, pending] = useActionState(cancelProject.bind(null, id), { failed: false });
  const text = getDictionary(language).cancelPage;

  return (
    <form action={action} className={styles.form}>
      {state.failed && <Notice kind="error">{text.failed}</Notice>}
      <div className={styles.row}>
        <button type="submit" disabled={pending} className={`${buttons.button} ${buttons.danger}`}>
          {text.confirm}
        </button>
        <Link href={`/projects/${id}`} className={`${buttons.button} ${buttons.plain}`}>
          {text.keep}
        </Link>
      </div>
    </form>
  );
}
