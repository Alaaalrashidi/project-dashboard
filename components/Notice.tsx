import styles from "./Notice.module.css";

type Props = { kind: "success" | "error"; children: React.ReactNode };

export function Notice({ kind, children }: Props) {
  return (
    <p role={kind === "error" ? "alert" : "status"} className={`${styles.notice} ${styles[kind]}`}>
      {children}
    </p>
  );
}
