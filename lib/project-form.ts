import { engineers, owners, phases, type Phase, type Project } from "./projects";

/** Form fields, in the order they appear on the page. */
export const projectFields = [
  "titleEn",
  "titleAr",
  "owner",
  "engineer",
  "startDate",
  "completionDate",
  "cost",
  "phase",
] as const;
export type ProjectField = (typeof projectFields)[number];
export type ProjectFieldError = "required" | "tooLong" | "choice" | "date" | "dateOrder" | "cost";

type Values = Record<ProjectField, string>;
type Errors = Partial<Record<ProjectField, ProjectFieldError>>;

export type ProjectFormState = {
  /** Goes up with every rejected submit, so the form redraws with what was typed. */
  attempt: number;
  values: Values;
  errors: Errors;
  saveFailed: boolean;
};

const emptyValues = Object.fromEntries(projectFields.map((field) => [field, ""])) as Values;

export const emptyProjectForm: ProjectFormState = {
  attempt: 0,
  values: emptyValues,
  errors: {},
  saveFailed: false,
};

const MAX_TITLE_LENGTH = 120;
const MAX_COST = 999_999_999_999;

function hasKey<T extends object>(object: T, key: string): key is Extract<keyof T, string> {
  return Object.hasOwn(object, key);
}

/** True for a real calendar day between 2000 and 2100, written as 2026-12-27. */
export function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < "2000-01-01" || value > "2100-12-31") return false;
  const date = new Date(value);
  // Rejects days that do not exist, such as 30 February.
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Reads 250,000 and also ٢٥٠٬٠٠٠. Returns null when it is not a usable cost. */
function readCost(value: string) {
  const plain = value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/٫/g, ".")
    .replace(/[,٬\s]/g, "");
  if (!/^\d+(\.\d{1,3})?$/.test(plain)) return null;
  const cost = Number(plain);
  return cost > 0 && cost <= MAX_COST ? cost : null;
}

/** Checks a submitted form. `project` is null when any field has an error. */
export function readProjectForm(formData: FormData) {
  const values = { ...emptyValues };
  for (const field of projectFields) {
    const value = formData.get(field);
    if (typeof value === "string") values[field] = value.trim();
  }

  const errors: Errors = {};
  for (const field of ["titleEn", "titleAr"] as const) {
    if (values[field].length > MAX_TITLE_LENGTH) errors[field] = "tooLong";
  }
  if (!hasKey(owners, values.owner)) errors.owner = "choice";
  if (!hasKey(engineers, values.engineer)) errors.engineer = "choice";
  if (!phases.includes(values.phase as Phase)) errors.phase = "choice";
  if (!isRealDate(values.startDate)) errors.startDate = "date";
  if (!isRealDate(values.completionDate)) errors.completionDate = "date";
  else if (!errors.startDate && values.completionDate <= values.startDate) {
    errors.completionDate = "dateOrder";
  }
  const cost = readCost(values.cost);
  if (cost === null) errors.cost = "cost";
  for (const field of ["titleEn", "titleAr", "cost"] as const) {
    if (!values[field]) errors[field] = "required";
  }

  let project: Omit<Project, "id"> | null = null;
  if (
    Object.keys(errors).length === 0 &&
    cost !== null &&
    hasKey(owners, values.owner) &&
    hasKey(engineers, values.engineer)
  ) {
    project = {
      title: { en: values.titleEn, ar: values.titleAr },
      owner: owners[values.owner],
      submittedBy: engineers[values.engineer],
      startDate: values.startDate,
      completionDate: values.completionDate,
      cost,
      phase: values.phase as Phase,
    };
  }
  return { values, errors, project };
}
