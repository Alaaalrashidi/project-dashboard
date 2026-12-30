import "server-only";
import { connection } from "next/server";
import type { Localized } from "./i18n";
import { engineers, type Department, type NewProject, type Phase, type Project } from "./projects";
import { getDatabase } from "./supabase";

type ProjectRow = {
  id: string;
  title_en: string;
  title_ar: string;
  /** Only on projects from before sign-in. */
  submitted_by: string | null;
  /** Empty when the account was deleted. */
  submitter_name: string | null;
  start_date: string;
  completion_date: string;
  cost: number;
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
    submittedBy: submitterOf(row),
    startDate: row.start_date,
    completionDate: row.completion_date,
    cost: row.cost,
    phase: row.phases[0]?.phase ?? "planning",
  };
}

/** Every project, newest submission first. Null when the database cannot be read. */
export async function getProjects(): Promise<Project[] | null> {
  await connection(); // Read on every visit, never while building.
  try {
    const { data } = await (await getDatabase())
      .from("projects")
      .select(
        "id, title_en, title_ar, submitted_by, submitter_name, start_date, completion_date, cost, department:departments(name_en, name_ar), phases:project_phases(phase)",
      )
      .order("submitted_at", { ascending: false })
      .order("started_on", { referencedTable: "phases", ascending: false })
      .order("id", { referencedTable: "phases", ascending: false })
      .limit(1, { referencedTable: "phases" })
      .overrideTypes<ProjectRow[], { merge: false }>()
      .throwOnError();
    return data.map(toProject);
  } catch (error) {
    console.error("Could not load the projects", error);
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

/** Saves a project with its first phase, and returns its id. */
export async function saveProject(
  project: NewProject,
): Promise<{ id: string } | { failed: "department" | "database" }> {
  try {
    const { data, error } = await (await getDatabase()).rpc("submit_project", {
      p_title_en: project.title.en,
      p_title_ar: project.title.ar,
      p_department_id: project.departmentId,
      p_start_date: project.startDate,
      p_completion_date: project.completionDate,
      p_cost: project.cost,
      p_phase: project.phase,
    });
    if (!error) return { id: data as string };
    // The department was removed after the form was opened.
    if (error.code === UNKNOWN_LINK) return { failed: "department" };
    throw error;
  } catch (error) {
    console.error("Could not save the submitted project", error);
    return { failed: "database" };
  }
}
