import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { ProjectList } from "./ProjectList";
import { Section } from "./Section";
import styles from "./NeedsAttention.module.css";

type Props = { language: Language; role: Role; projects: Project[] };

/** Projects waiting for this person: returned ones, or ones to review. */
export function NeedsAttention({ language, role, projects }: Props) {
  const text = getDictionary(language);
  const waiting = role === "team_leader" ? "pending" : "returned";
  const found = projects.filter((project) => project.status === waiting);

  return (
    <Section title={text.home.attention[role]}>
      {found.length > 0 ? (
        <ProjectList language={language} role={role} projects={found} showComments />
      ) : (
        <p className={styles.empty}>
          {projects.length > 0 ? text.home.nothing[role] : text.dashboards[role].empty}
        </p>
      )}
      {projects.length > 0 && (
        <Link href="/projects" className={styles.all}>
          {text.home.seeAll}
        </Link>
      )}
    </Section>
  );
}
