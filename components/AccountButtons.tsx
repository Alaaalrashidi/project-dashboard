"use client";

import { useActionState, useState } from "react";
import { deleteAccount, signOut } from "@/lib/account-actions";
import { getDictionary, type Language } from "@/lib/i18n";
import { FormField } from "./FormField";
import { Notice } from "./Notice";
import buttons from "./Button.module.css";
import styles from "./AccountButtons.module.css";

/** Log out, and delete the account after asking for the password. */
export function AccountButtons({ language }: { language: Language }) {
  const [state, action, pending] = useActionState(deleteAccount, { attempt: 0 });
  const [confirming, setConfirming] = useState(false);
  const text = getDictionary(language).account;

  return (
    <div className={styles.area}>
      <div className={styles.row}>
        <form action={signOut}>
          <button type="submit" className={buttons.button}>
            {text.signOut}
          </button>
        </form>
        {!confirming && (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className={`${buttons.button} ${buttons.dangerOutline}`}
          >
            {text.deleteAccount}
          </button>
        )}
      </div>

      {confirming && (
        <form key={state.attempt} action={action} noValidate className={styles.confirm}>
          <h2 className={styles.title}>{text.deleteTitle}</h2>
          <p>{text.deleteWarning}</p>
          {state.failure && (
            <Notice kind="error">
              {state.failure === "wrongDetails" ? text.wrongPassword : text.failures[state.failure]}
            </Notice>
          )}
          <FormField
            name="password"
            label={text.labels.password}
            defaultValue=""
            type="password"
            autoComplete="current-password"
            autoFocus
          />
          <div className={styles.row}>
            <button
              type="submit"
              disabled={pending}
              className={`${buttons.button} ${buttons.danger}`}
            >
              {pending ? text.working : text.deleteForever}
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => setConfirming(false)}
              className={`${buttons.button} ${buttons.plain}`}
            >
              {text.cancel}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
