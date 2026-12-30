"use client";

import { useActionState } from "react";
import { reviewProject } from "@/lib/project-actions";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { FormField } from "./FormField";
import { Notice } from "./Notice";
import { useFocusFirstError } from "./useFocusFirstError";
import buttons from "./Button.module.css";
import styles from "./ReviewForm.module.css";

export function ReviewForm({ language, project }: { language: Language; project: Project }) {
  const [state, action, pending] = useActionState(
    reviewProject.bind(null, project.id, project.updatedAt),
    { attempt: 0, comment: project.reviewComment ?? "" },
  );
  const form = useFocusFirstError(state.attempt);
  const text = getDictionary(language).review;

  return (
    <form key={state.attempt} ref={form} action={action} noValidate className={styles.form}>
      {state.failure && <Notice kind="error">{text.failures[state.failure]}</Notice>}
      <FormField
        name="comment"
        label={text.comment}
        hint={text.commentHint}
        error={state.error && text.errors[state.error]}
        defaultValue={state.comment}
        rows={4}
      />
      <div className={styles.row}>
        <button
          type="submit"
          name="decision"
          value="approved"
          disabled={pending}
          className={buttons.button}
        >
          {text.approve}
        </button>
        <button
          type="submit"
          name="decision"
          value="returned"
          disabled={pending}
          className={`${buttons.button} ${buttons.dangerOutline}`}
        >
          {text.return}
        </button>
      </div>
    </form>
  );
}
