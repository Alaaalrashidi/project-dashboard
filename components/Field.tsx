import styles from "./Field.module.css";

type Props = { label: string; className?: string; children: React.ReactNode };

/** One label and its value. Use inside a <dl>. */
export function Field({ label, className, children }: Props) {
  return (
    <div className={className}>
      <dt className={styles.label}>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
