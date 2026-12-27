"use client";

import { useState } from "react";
import { getDictionary, languages, type Language } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { PhaseFilter, type PhaseChoice } from "./PhaseFilter";
import { ProjectCard } from "./ProjectCard";
import { ProjectTable } from "./ProjectTable";
import { SearchField } from "./SearchField";
import styles from "./ProjectBrowser.module.css";

/** Searches both languages, so a term still matches after switching. */
function matchesSearch(project: Project, search: string) {
  const term = search.trim().toLowerCase();
  return [project.title, project.owner, project.submittedBy].some((value) =>
    languages.some((language) => value[language].toLowerCase().includes(term)),
  );
}

export function ProjectBrowser({ language, projects }: { language: Language; projects: Project[] }) {
  const [search, setSearch] = useState("");
  const [phase, setPhase] = useState<PhaseChoice>("all");
  const text = getDictionary(language);

  const found = projects.filter((project) => matchesSearch(project, search));
  const visible = found.filter((project) => phase === "all" || project.phase === phase);

  function clearFilters() {
    setSearch("");
    setPhase("all");
  }

  return (
    <section aria-label={text.heading}>
      <div className={styles.controls}>
        <PhaseFilter language={language} projects={found} value={phase} onChange={setPhase} />
        <SearchField
          label={text.searchLabel}
          placeholder={text.searchPlaceholder}
          value={search}
          onChange={setSearch}
        />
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
        <>
          {/* Wide screens get the table, narrower ones get cards. CSS shows only one. */}
          <div className={styles.wide}>
            <ProjectTable language={language} projects={visible} />
          </div>
          <ul className={styles.narrow}>
            {visible.map((project) => (
              <li key={project.id}>
                <ProjectCard language={language} project={project} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
