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

  const id = crypto.randomUUID();
  try {
    await saveProject({ id, ...project });
  } catch (error) {
    console.error("Could not save the submitted project", error);
    return { attempt, values, errors, saveFailed: true };
  }
  redirect(`/?submitted=${id}`);
}
