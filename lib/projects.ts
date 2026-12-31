import type { Localized } from "./i18n";

/** Phases in the order a project moves through them. */
export const phases = ["planning", "design", "execution", "handover", "completed"] as const;
export type Phase = (typeof phases)[number];

export type Role = "engineer" | "team_leader";
export const statuses = ["pending", "approved", "returned", "cancelled"] as const;
export type ProjectStatus = (typeof statuses)[number];

export function isProjectStatus(value: unknown): value is ProjectStatus {
  return statuses.includes(value as ProjectStatus);
}

/** When a project entered a phase. */
export type PhaseStart = { phase: Phase; startedOn: string };

export type Project = {
  id: string;
  title: Localized;
  owner: Localized;
  departmentId: number;
  submittedBy: Localized;
  submitterPhoto: string | null;
  /** ISO dates, for example 2026-03-01. */
  startDate: string;
  completionDate: string;
  /** Total cost in Kuwaiti dinars. */
  cost: number;
  phase: Phase;
  status: ProjectStatus;
  /** What the Team Leader wrote with the latest decision. */
  reviewComment: string | null;
  /** Shows whether a project changed while someone was looking at it. */
  updatedAt: string;
};

/** What the submit form sends to the database. */
export type NewProject = {
  title: Localized;
  departmentId: number;
  startDate: string;
  completionDate: string;
  cost: number;
  phase: Phase;
};

/** A project owner. The list lives in the database. */
export type Department = { id: number; name: Localized };

const engineer = (number: string): Localized => ({
  en: `Senior Engineer ${number}`,
  ar: `كبير مهندسين ${number}`,
});

// Made-up data only. Never put real names or civil IDs here.
/** Names for projects from before sign-in, which only have an engineer number. */
export const engineers = {
  "01": engineer("01"),
  "02": engineer("02"),
  "03": engineer("03"),
  "04": engineer("04"),
  "05": engineer("05"),
} satisfies Record<string, Localized>;
