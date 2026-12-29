import type { Localized } from "./i18n";

/** Phases in the order a project moves through them. */
export const phases = ["planning", "design", "execution", "handover", "completed"] as const;
export type Phase = (typeof phases)[number];

export type Project = {
  id: string;
  title: Localized;
  owner: Localized;
  submittedBy: Localized;
  /** ISO dates, for example 2026-03-01. */
  startDate: string;
  completionDate: string;
  /** Total cost in Kuwaiti dinars. */
  cost: number;
  phase: Phase;
};

/** What the submit form sends to the database. */
export type NewProject = {
  title: Localized;
  departmentId: number;
  /** Engineer number, for example 01. */
  engineer: string;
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
/** The Senior Engineers who can be chosen on the submit form. */
export const engineers = {
  "01": engineer("01"),
  "02": engineer("02"),
  "03": engineer("03"),
  "04": engineer("04"),
  "05": engineer("05"),
} satisfies Record<string, Localized>;
