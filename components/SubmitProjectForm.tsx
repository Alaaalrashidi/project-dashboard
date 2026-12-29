"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitProject } from "@/lib/actions";
import { getDictionary, type Language, type Localized } from "@/lib/i18n";
import { emptyProjectForm, type ProjectField } from "@/lib/project-form";
import { engineers, phases, type Department } from "@/lib/projects";
import { DateField } from "./DateField";
import { FormField } from "./FormField";
import { Notice } from "./Notice";
import { SubmitButton } from "./SubmitButton";
import styles from "./SubmitProjectForm.module.css";

function toOptions(choices: [value: string, label: Localized][], language: Language) {
  return choices
    .map(([value, label]) => ({ value, label: label[language] }))
    .sort((a, b) => a.label.localeCompare(b.label, language));
}

type Props = { language: Language; departments: Department[] };

export function SubmitProjectForm({ language, departments }: Props) {
  const [state, action, pending] = useActionState(submitProject, emptyProjectForm);
  const form = useRef<HTMLFormElement>(null);
  const dictionary = getDictionary(language);
  const text = dictionary.submit;
  const hasErrors = Object.keys(state.errors).length > 0;

  // After a rejected submit, take the engineer to the first field to fix.
  useEffect(() => {
    if (state.attempt > 0) {
      form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state.attempt]);

  function fieldProps(name: ProjectField) {
    const error = state.errors[name];
    return {
      name,
      label: text.labels[name],
      hint: text.hints[name],
      error: error && text.errors[error],
      defaultValue: state.values[name],
    };
  }

  return (
    // noValidate: the browser's own messages follow the browser's language, not the page's.
    <form key={state.attempt} ref={form} action={action} noValidate className={styles.form}>
      {(hasErrors || state.saveFailed) && (
        <div className={styles.full}>
          <Notice kind="error">{state.saveFailed ? text.saveFailed : text.checkFields}</Notice>
        </div>
      )}
      <FormField {...fieldProps("titleEn")} textLanguage="en" />
      <FormField {...fieldProps("titleAr")} textLanguage="ar" />
      <FormField
        {...fieldProps("owner")}
        options={toOptions(
          departments.map(({ id, name }) => [String(id), name]),
          language,
        )}
        placeholder={text.choose}
      />
      <FormField
        {...fieldProps("engineer")}
        options={toOptions(Object.entries(engineers), language)}
        placeholder={text.choose}
      />
      <DateField {...fieldProps("startDate")} language={language} />
      <DateField {...fieldProps("completionDate")} language={language} />
      <FormField {...fieldProps("cost")} inputMode="decimal" />
      <FormField
        {...fieldProps("phase")}
        options={phases.map((phase) => ({ value: phase, label: dictionary.phases[phase] }))}
        placeholder={text.choose}
      />
      <div className={styles.full}>
        <SubmitButton label={text.send} pendingLabel={text.sending} pending={pending} />
      </div>
    </form>
  );
}
