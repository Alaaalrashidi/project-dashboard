import styles from "./Section.module.css";

type Props = { title: string; intro?: string; children: React.ReactNode };

/** A titled part of a page. */
export function Section({ title, intro, children }: Props) {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
      {children}
    </section>
  );
}
