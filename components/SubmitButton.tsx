import styles from "./Button.module.css";

type Props = { label: string; pendingLabel: string; pending: boolean };

export function SubmitButton({ label, pendingLabel, pending }: Props) {
  return (
    <button type="submit" disabled={pending} className={styles.button}>
      {pending ? pendingLabel : label}
    </button>
  );
}
