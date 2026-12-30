"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUp } from "@/lib/account-actions";
import { emptySignUp, type SignUpField } from "@/lib/account-form";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Department } from "@/lib/projects";
import { departmentOptions } from "./departmentOptions";
import { FormField } from "./FormField";
import { Notice } from "./Notice";
import { SubmitButton } from "./SubmitButton";
import { useFocusFirstError } from "./useFocusFirstError";
import styles from "./Form.module.css";

type Props = { language: Language; departments: Department[] };

export function SignUpForm({ language, departments }: Props) {
  const [state, action, pending] = useActionState(signUp, emptySignUp);
  const form = useFocusFirstError(state.attempt);
  const text = getDictionary(language).account;
  const message = state.failure
    ? text.failures[state.failure]
    : Object.keys(state.errors).length > 0 && text.checkFields;

  function fieldProps(name: SignUpField) {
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
    <form key={state.attempt} ref={form} action={action} noValidate className={styles.form}>
      {message && (
        <div className={styles.full}>
          <Notice kind="error">{message}</Notice>
        </div>
      )}
      <FormField {...fieldProps("name")} autoComplete="name" />
      <FormField {...fieldProps("email")} type="email" autoComplete="email" />
      <FormField {...fieldProps("password")} type="password" autoComplete="new-password" />
      <FormField
        {...fieldProps("department")}
        options={departmentOptions(departments, language)}
        placeholder={text.choose}
      />
      <FormField {...fieldProps("birthDate")} type="date" autoComplete="bday" />
      <FormField {...fieldProps("phone")} type="tel" autoComplete="tel" />
      <div className={`${styles.full} ${styles.actions}`}>
        <SubmitButton label={text.signUp} pendingLabel={text.working} pending={pending} />
        <p>
          {text.haveAccount} <Link href="/sign-in">{text.signIn}</Link>
        </p>
      </div>
    </form>
  );
}
