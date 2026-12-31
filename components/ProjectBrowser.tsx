"use client";

import { useState } from "react";
import { getDictionary, languages, type Language } from "@/lib/i18n";
import type { Project, Role } from "@/lib/projects";
import { PhaseSelect, type PhaseChoice } from "./PhaseSelect";
import { ProjectList } from "./ProjectList";
import { SearchField } from "./SearchField";
import { StatusFilter, type StatusChoice } from "./StatusFilter";
import styles from "./ProjectBrowser.module.css";

/** Searches both languages, so a term still matches after switching. */
function matchesSearch(project: Project, search: string) {
  const term = search.trim().toLowerCase();
  return [project.title, project.owner, project.submittedBy].some((value) =>
    languages.some((language) => value[language].toLowerCase().includes(term)),
  );
}

type Props = {
  language: Language;
  role: Role;
  projects: Project[];
  /** The status chosen when the page opens. */
  startStatus: StatusChoice;
};

export function ProjectBrowser({ language, role, projects, startStatus }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(startStatus);
  const [phase, setPhase] = useState<PhaseChoice>("all");
  const text = getDictionary(language);

  // The status buttons count what the search and the phase leave over.
  const found = projects.filter(
    (project) => matchesSearch(project, search) && (phase === "all" || project.phase === phase),
  );
  const visible = found.filter((project) => status === "all" || project.status === status);

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setPhase("all");
  }

  if (projects.length === 0) return <p className={styles.empty}>{text.dashboards[role].empty}</p>;

  return (
    <section aria-labelledby="projects-list">
      <h2 id="projects-list" className="visuallyHidden">
        {text.dashboards[role].heading}
      </h2>
      <div className={styles.controls}>
        <SearchField
          label={text.searchLabel}
          placeholder={text.searchPlaceholder}
          value={search}
          onChange={setSearch}
        />
        <PhaseSelect language={language} value={phase} onChange={setPhase} />
      </div>
      <div className={styles.controls}>
        <StatusFilter language={language} projects={found} value={status} onChange={setStatus} />
      </div>

      <p role="status" className="visuallyHidden">
        {text.projectCount}: {visible.length}
      </p>

      {visible.length === 0 ? (
        <div className={styles.empty}>
          <p>{text.noResults}</p>
          <button type="button" onClick={clearFilters} className={styles.clear}>
            {text.clearFilters}
          </button>
        </div>
      ) : (
        <ProjectList language={language} role={role} projects={visible} />
      )}
    </section>
  );
}
