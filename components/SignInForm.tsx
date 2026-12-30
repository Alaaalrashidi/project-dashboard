"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn } from "@/lib/account-actions";
import { getDictionary, type Language } from "@/lib/i18n";
import { FormField } from "./FormField";
import { Notice } from "./Notice";
import { SubmitButton } from "./SubmitButton";
import styles from "./Form.module.css";

export function SignInForm({ language }: { language: Language }) {
  const [state, action, pending] = useActionState(signIn, { attempt: 0, email: "" });
  const text = getDictionary(language).account;

  return (
    <form key={state.attempt} action={action} noValidate className={styles.form}>
      {state.failure && (
        <div className={styles.full}>
          <Notice kind="error">{text.failures[state.failure]}</Notice>
        </div>
      )}
      <div className={styles.full}>
        <FormField
          name="email"
          label={text.labels.email}
          defaultValue={state.email}
          type="email"
          autoComplete="email"
        />
      </div>
      <div className={styles.full}>
        <FormField
          name="password"
          label={text.labels.password}
          defaultValue=""
          type="password"
          autoComplete="current-password"
        />
      </div>
      <div className={`${styles.full} ${styles.actions}`}>
        <SubmitButton label={text.signIn} pendingLabel={text.working} pending={pending} />
        <p>
          {text.noAccount} <Link href="/sign-up">{text.signUp}</Link>
        </p>
      </div>
    </form>
  );
}
