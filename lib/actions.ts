"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isLanguage, LANGUAGE_COOKIE } from "./i18n";
import { readProjectForm, type ProjectFormState } from "./project-form";
import { saveProject } from "./project-store";

export async function setLanguage(formData: FormData) {
  const language = formData.get("language");
  if (!isLanguage(language)) return;
  (await cookies()).set(LANGUAGE_COOKIE, language, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    path: "/",
  });
}

// There is no sign-in yet, so anyone who can open the site can submit a project.
export async function submitProject(
  previous: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const attempt = previous.attempt + 1;
  const { values, errors, project } = readProjectForm(formData);
  if (!project) return { attempt, values, errors, saveFailed: false };

  const saved = await saveProject(project);
  if ("failed" in saved) {
    return saved.failed === "department"
      ? { attempt, values, errors: { owner: "choice" }, saveFailed: false }
      : { attempt, values, errors, saveFailed: true };
  }
  redirect(`/?submitted=${saved.id}`);
}
