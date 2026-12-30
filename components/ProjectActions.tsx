import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import styles from "./ProjectActions.module.css";

type Props = { language: Language; role: Role; project: Project };

/** What this person can do with a project. The database checks it again. */
export function ProjectActions({ language, role, project }: Props) {
  if (project.status === "cancelled") return null;
  const text = getDictionary(language).actions;
  const title = project.title[language];
  const links =
    role === "team_leader"
      ? [{ path: "review", label: project.status === "pending" ? text.review : text.changeDecision }]
      : [
          { path: "edit", label: text.edit },
          { path: "cancel", label: text.cancel },
        ];

  return (
    <div className={styles.actions}>
      {links.map(({ path, label }) => (
        <Link
          key={path}
          href={`/projects/${project.id}/${path}`}
          aria-label={`${label}: ${title}`}
          className={`${styles.link} ${path === "cancel" ? styles.danger : ""}`}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
