import styles from "./HomeHeading.module.css";

type Props = { title: string; intro: string; children?: React.ReactNode };

/** The heading of a full-width page, with an optional button at the end. */
export function PageTitle({ title, intro, children }: Props) {
  return (
    <div className={styles.heading}>
      <div>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.intro}>{intro}</p>
      </div>
      {children}
    </div>
  );
}
