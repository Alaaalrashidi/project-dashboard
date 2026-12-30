import Link from "next/link";
import styles from "./FormPage.module.css";

type Props = {
  title: string;
  intro?: string;
  /** Link back to the homepage. */
  back?: string;
  size?: "wide" | "small";
  children: React.ReactNode;
};

/** A centred page with a heading, for forms and the profile. */
export function FormPage({ title, intro, back, size = "wide", children }: Props) {
  return (
    <div className={`${styles.page} ${styles[size]}`}>
      {back && (
        <Link href="/" className={styles.back}>
          {back}
        </Link>
      )}
      <h1 className={styles.title}>{title}</h1>
      {intro && <p className={styles.intro}>{intro}</p>}
      {children}
    </div>
  );
}
