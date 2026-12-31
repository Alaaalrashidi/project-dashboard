import Link from "next/link";
import styles from "./FormPage.module.css";

type Props = {
  title: string;
  /** Shown beside the title, such as a status. */
  badge?: React.ReactNode;
  intro?: string;
  back?: { href: string; label: string };
  size?: "wide" | "small";
  children: React.ReactNode;
};

/** A centred page with a heading, for forms, the profile and one project. */
export function FormPage({ title, badge, intro, back, size = "wide", children }: Props) {
  return (
    <div className={`${styles.page} ${styles[size]}`}>
      {back && (
        <Link href={back.href} className={styles.back}>
          {back.label}
        </Link>
      )}
      <div className={styles.heading}>
        <div className={styles.top}>
          <h1 className={styles.title}>{title}</h1>
          {badge}
        </div>
        {intro && <p className={styles.intro}>{intro}</p>}
      </div>
      {children}
    </div>
  );
}
