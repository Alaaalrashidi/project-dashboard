import type { Language } from "@/lib/i18n";
import type { Department } from "@/lib/projects";

/** Departments as list choices, in alphabetical order for the page's language. */
export function departmentOptions(departments: Department[], language: Language) {
  return departments
    .map(({ id, name }) => ({ value: String(id), label: name[language] }))
    .sort((a, b) => a.label.localeCompare(b.label, language));
}
