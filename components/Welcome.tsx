import { getDictionary, type Language } from "@/lib/i18n";
import type { Role } from "@/lib/projects";
import { ButtonLink } from "./ButtonLink";
import { DashboardTabs, type DashboardPage } from "./DashboardTabs";
import styles from "./Welcome.module.css";

type Props = { language: Language; name: string; role: Role; current: DashboardPage };

/** Greets the person by name, with the tabs for the main pages below. */
export function Welcome({ language, name, role, current }: Props) {
  const text = getDictionary(language);

  return (
    <>
      <div className={styles.heading}>
        <div className={styles.person}>
          <h1 className={styles.title}>
            {text.home.greeting} <bdi>{name}</bdi>
          </h1>
          <p className={styles.role}>{text.roles[role]}</p>
        </div>
        {role === "engineer" && <ButtonLink href="/submit">{text.submit.link}</ButtonLink>}
      </div>
      <DashboardTabs language={language} current={current} />
    </>
  );
}
