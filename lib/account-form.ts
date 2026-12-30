import { toLatinDigits } from "./digits";
import { isRealDate } from "./project-form";

/** Sign-up fields, in the order they appear on the page. */
export const signUpFields = [
  "name",
  "email",
  "password",
  "department",
  "birthDate",
  "phone",
] as const;
export type SignUpField = (typeof signUpFields)[number];
export type SignUpFieldError =
  | "required"
  | "nameLength"
  | "email"
  | "emailRefused"
  | "password"
  | "weakPassword"
  | "choice"
  | "birthDate"
  | "phone";
export type AccountFailure = "wrongDetails" | "notConfirmed" | "emailNotAllowed" | "emailLimit" | "tooMany" | "unavailable";

type Values = Record<SignUpField, string>;
type Errors = Partial<Record<SignUpField, SignUpFieldError>>;

export type SignUpState = {
  /** Goes up with every rejected submit, so the form redraws with what was typed. */
  attempt: number;
  /** The password is never sent back to the page. */
  values: Values;
  errors: Errors;
  failure?: AccountFailure;
};

export type SignInState = { attempt: number; email: string; failure?: AccountFailure };
export type DeleteAccountState = { attempt: number; failure?: AccountFailure };

const emptyValues = Object.fromEntries(signUpFields.map((field) => [field, ""])) as Values;
export const emptySignUp: SignUpState = { attempt: 0, values: emptyValues, errors: {} };

export const MIN_PASSWORD_LENGTH = 8;
/** The password scrambler ignores everything after 72 bytes. */
const MAX_PASSWORD_BYTES = 72;

/** Checks a submitted sign-up form. `password` is kept apart from the values shown again. */
export function readSignUpForm(formData: FormData) {
  const values = { ...emptyValues };
  for (const field of signUpFields) {
    const value = formData.get(field);
    if (typeof value === "string" && field !== "password") values[field] = value.trim();
  }
  const password = String(formData.get("password") ?? "");
  // Accepts 5000 0000 and +965 5000 0000.
  const phone = toLatinDigits(values.phone).replace(/[\s-]/g, "").replace(/^(\+|00)965/, "");

  const errors: Errors = {};
  if (values.name.length > 100) errors.name = "nameLength";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > 254) {
    errors.email = "email";
  }
  if (
    password.length < MIN_PASSWORD_LENGTH ||
    new TextEncoder().encode(password).length > MAX_PASSWORD_BYTES
  ) {
    errors.password = "password";
  }
  if (!/^\d{1,9}$/.test(values.department)) errors.department = "choice";
  const today = new Date().toISOString().slice(0, 10);
  if (!isRealDate(values.birthDate, "1900-01-01", today)) errors.birthDate = "birthDate";
  if (!/^\d{8}$/.test(phone)) errors.phone = "phone";
  for (const field of ["name", "email", "phone"] as const) {
    if (!values[field]) errors[field] = "required";
  }
  if (!password) errors.password = "required";

  return { values, errors, password, phone };
}
