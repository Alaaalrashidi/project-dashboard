"use server";

import { redirect } from "next/navigation";
import { readProjectForm, type ProjectFormState } from "./project-form";
import * as store from "./project-store";
import type { NewProject } from "./projects";
import { requireUser } from "./session";

// The database checks who may do each of these. A page only decides what to show.

async function send(
  previous: ProjectFormState,
  formData: FormData,
  save: (project: NewProject) => Promise<store.Saved>,
  done: "submitted" | "updated",
): Promise<ProjectFormState> {
  await requireUser();
  const attempt = previous.attempt + 1;
  const { values, errors, project } = readProjectForm(formData);
  if (!project) return { attempt, values, errors, saveFailed: false };

  const saved = await save(project);
  if ("failed" in saved) {
    return saved.failed === "department"
      ? { attempt, values, errors: { owner: "choice" }, saveFailed: false }
      : { attempt, values, errors, saveFailed: true };
  }
  redirect(`/projects/${saved.id}?done=${done}`);
}

export async function submitProject(previous: ProjectFormState, formData: FormData) {
  return send(previous, formData, store.saveProject, "submitted");
}

export async function updateProject(id: string, previous: ProjectFormState, formData: FormData) {
  return send(previous, formData, (project) => store.updateProject(id, project), "updated");
}

export async function cancelProject(id: string): Promise<{ failed: boolean }> {
  await requireUser();
  if (!(await store.cancelProject(id))) return { failed: true };
  redirect(`/projects/${id}?done=cancelled`);
}

export type ReviewState = {
  attempt: number;
  comment: string;
  error?: "required" | "tooLong";
  failure?: "changed" | "unavailable";
};

export async function reviewProject(
  id: string,
  updatedAt: string,
  previous: ReviewState,
  formData: FormData,
): Promise<ReviewState> {
  await requireUser();
  const attempt = previous.attempt + 1;
  const comment = String(formData.get("comment") ?? "").trim();
  const decision = formData.get("decision") === "approved" ? "approved" : "returned";
  if (comment.length > 500) return { attempt, comment, error: "tooLong" };
  if (decision === "returned" && !comment) return { attempt, comment, error: "required" };

  const result = await store.reviewProject(id, decision, comment, updatedAt);
  if (result !== "saved") return { attempt, comment, failure: result };
  redirect(`/projects/${id}?done=${decision}`);
}
