import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { Localized } from "./i18n";
import { toPhotoUrl } from "./photo-store";
import {
  engineers,
  type Department,
  type NewProject,
  type Phase,
  type PhaseStart,
  type Project,
} from "./projects";
import { getDatabase } from "./supabase";

type ProjectRow = {
  id: string;
  title_en: string;
  title_ar: string;
  /** Only on projects from before sign-in. */
  submitted_by: string | null;
  /** Empty when the account was deleted. */
  submitter_name: string | null;
  submitter_photo: string | null;
  start_date: string;
  completion_date: string;
  cost: number;
  department_id: number;
  review_status: "pending" | "approved" | "returned";
  review_comment: string | null;
  cancelled_at: string | null;
  updated_at: string;
  department: { name_en: string; name_ar: string };
  /** Only the current phase is requested. */
  phases: { phase: Phase }[];
};

const deletedUser: Localized = { en: "Deleted user", ar: "مستخدم محذوف" };

function submitterOf({ submitter_name: name, submitted_by: number }: ProjectRow): Localized {
  if (name) return { en: name, ar: name };
  if (!number) return deletedUser;
  return (engineers as Record<string, Localized>)[number] ?? { en: number, ar: number };
}

function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: { en: row.title_en, ar: row.title_ar },
    owner: { en: row.department.name_en, ar: row.department.name_ar },
    departmentId: row.department_id,
    submittedBy: submitterOf(row),
    submitterPhoto: toPhotoUrl(row.submitter_photo),
    startDate: row.start_date,
    completionDate: row.completion_date,
    cost: row.cost,
    phase: row.phases[0]?.phase ?? "planning",
    status: row.cancelled_at ? "cancelled" : row.review_status,
    reviewComment: row.review_comment,
    updatedAt: row.updated_at,
  };
}

function selectProjects(database: Awaited<ReturnType<typeof getDatabase>>) {
  return database
    .from("projects")
    .select(
      "id, title_en, title_ar, submitted_by, submitter_name, submitter_photo, start_date, completion_date, cost, department_id, review_status, review_comment, cancelled_at, updated_at, department:departments(name_en, name_ar), phases:project_phases(phase)",
    )
    .order("submitted_at", { ascending: false })
    .order("started_on", { referencedTable: "phases", ascending: false })
    .order("id", { referencedTable: "phases", ascending: false })
    .limit(1, { referencedTable: "phases" });
}

/**
 * The projects this person may see, newest submission first: their own, or all
 * of them for a Team Leader. Null when the database cannot be read.
 */
export async function getProjects(): Promise<Project[] | null> {
  await connection(); // Read on every visit, never while building.
  try {
    const { data } = await selectProjects(await getDatabase())
      .overrideTypes<ProjectRow[], { merge: false }>()
      .throwOnError();
    return data.map(toProject);
  } catch (error) {
    console.error("Could not load the projects", error);
    return null;
  }
}

/** One project this person may see. Anything else goes back to the Home page. */
export async function requireProject(id: string): Promise<Project> {
  return (await getProjects())?.find((one) => one.id === id) ?? redirect("/");
}

/** One project that can still be changed. */
export async function requireOpenProject(id: string): Promise<Project> {
  const project = await requireProject(id);
  if (project.status === "cancelled") redirect(`/projects/${id}`);
  return project;
}

/** The phases a project went through, oldest first. Null when they cannot be read. */
export async function getPhaseHistory(projectId: string): Promise<PhaseStart[] | null> {
  try {
    const { data } = await (await getDatabase())
      .from("project_phases")
      .select("phase, started_on")
      .eq("project_id", projectId)
      .order("started_on")
      .order("id")
      .overrideTypes<{ phase: Phase; started_on: string }[], { merge: false }>()
      .throwOnError();
    return data.map((row) => ({ phase: row.phase, startedOn: row.started_on }));
  } catch (error) {
    console.error("Could not load the phase history", error);
    return null;
  }
}

/** The project owners to choose from. Null when the database cannot be read. */
export async function getDepartments(): Promise<Department[] | null> {
  await connection();
  try {
    const { data } = await (await getDatabase())
      .from("departments")
      .select("id, name_en, name_ar")
      .overrideTypes<{ id: number; name_en: string; name_ar: string }[], { merge: false }>()
      .throwOnError();
    return data.map((row) => ({ id: row.id, name: { en: row.name_en, ar: row.name_ar } }));
  } catch (error) {
    console.error("Could not load the departments", error);
    return null;
  }
}

/** Postgres code for a link to a row that does not exist. */
const UNKNOWN_LINK = "23503";

export type Saved = { id: string } | { failed: "department" | "database" };

/** Runs one of the database's own functions, which check who is asking. */
async function run(name: string, values: Record<string, unknown>) {
  return (await getDatabase()).rpc(name, values);
}

function toFailure(error: unknown): Saved {
  // The department was removed after the form was opened.
  if ((error as { code?: string }).code === UNKNOWN_LINK) return { failed: "department" };
  console.error("Could not save the project", error);
  return { failed: "database" };
}

function toValues(project: NewProject) {
  return {
    p_title_en: project.title.en,
    p_title_ar: project.title.ar,
    p_department_id: project.departmentId,
    p_start_date: project.startDate,
    p_completion_date: project.completionDate,
    p_cost: project.cost,
    p_phase: project.phase,
  };
}

/** Saves a new project with its first phase. */
export async function saveProject(project: NewProject): Promise<Saved> {
  const { data, error } = await run("submit_project", toValues(project));
  return error ? toFailure(error) : { id: data as string };
}

/** Saves changes to the person's own project and sends it back for review. */
export async function updateProject(id: string, project: NewProject): Promise<Saved> {
  const { data, error } = await run("update_project", { p_id: id, ...toValues(project) });
  if (error) return toFailure(error);
  return data ? { id } : { failed: "database" };
}

/** False when the project is not theirs, is already cancelled, or could not be saved. */
export async function cancelProject(id: string): Promise<boolean> {
  const { data, error } = await run("cancel_project", { p_id: id });
  if (error) console.error("Could not cancel the project", error);
  return data === true;
}

/** Saves the Team Leader's decision on the exact version they were looking at. */
export async function reviewProject(
  id: string,
  decision: "approved" | "returned",
  comment: string,
  updatedAt: string,
): Promise<"saved" | "changed" | "unavailable"> {
  const { data, error } = await run("review_project", {
    p_id: id,
    p_decision: decision,
    p_comment: comment,
    p_updated_at: updatedAt,
  });
  if (error) {
    console.error("Could not save the decision", error);
    return "unavailable";
  }
  return data ? "saved" : "changed";
}
