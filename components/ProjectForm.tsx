"use client";

import { useActionState } from "react";
import { getDictionary, type Language } from "@/lib/i18n";
import { newProjectForm, type ProjectField, type ProjectFormState } from "@/lib/project-form";
import { phases, type Department } from "@/lib/projects";
import { DateField } from "./DateField";
import { departmentOptions } from "./departmentOptions";
import { FormField } from "./FormField";
import { Notice } from "./Notice";
import { SubmitButton } from "./SubmitButton";
import { useFocusFirstError } from "./useFocusFirstError";
import styles from "./Form.module.css";

type Props = {
  language: Language;
  departments: Department[];
  action: (previous: ProjectFormState, formData: FormData) => Promise<ProjectFormState>;
  /** What the project holds now, when editing one. */
  values?: ProjectFormState["values"];
  submitLabel: string;
};

/** The project fields, used for both adding and editing. */
export function ProjectForm({ language, departments, action, values, submitLabel }: Props) {
  const [state, send, pending] = useActionState(action, newProjectForm(values));
  const form = useFocusFirstError(state.attempt);
  const dictionary = getDictionary(language);
  const text = dictionary.submit;
  const hasErrors = Object.keys(state.errors).length > 0;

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
    <form key={state.attempt} ref={form} action={send} noValidate className={styles.form}>
      {(hasErrors || state.saveFailed) && (
        <div className={styles.full}>
          <Notice kind="error">{state.saveFailed ? text.saveFailed : text.checkFields}</Notice>
        </div>
      )}
      <FormField {...fieldProps("titleEn")} textLanguage="en" />
      <FormField {...fieldProps("titleAr")} textLanguage="ar" />
      <FormField
        {...fieldProps("owner")}
        options={departmentOptions(departments, language)}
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
        <SubmitButton label={submitLabel} pendingLabel={text.sending} pending={pending} />
      </div>
    </form>
  );
}
