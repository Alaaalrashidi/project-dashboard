"use server";

import type { AuthError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  readSignUpForm,
  type AccountFailure,
  type DeleteAccountState,
  type SignInState,
  type SignUpState,
} from "./account-form";
import { deletePhoto } from "./photo-store";
import { requireUser } from "./session";
import { getDatabase, getSeparateDatabase } from "./supabase";

function toFailure(error: AuthError): AccountFailure {
  switch (error.code) {
    case "invalid_credentials":
      return "wrongDetails";
    case "email_not_confirmed":
      return "notConfirmed";
    case "email_address_not_authorized":
      return "emailNotAllowed";
    case "over_email_send_rate_limit":
      return "emailLimit";
    case "over_request_rate_limit":
      return "tooMany";
    default:
      console.error("Account request failed", error);
      return "unavailable";
  }
}

export async function signUp(previous: SignUpState, formData: FormData): Promise<SignUpState> {
  const attempt = previous.attempt + 1;
  const { values, errors, password, phone } = readSignUpForm(formData);
  if (Object.keys(errors).length > 0) return { attempt, values, errors };

  const site = (await headers()).get("origin") ?? "http://localhost:3000";
  const { data, error } = await (await getDatabase()).auth.signUp({
    email: values.email,
    password,
    options: {
      emailRedirectTo: `${site}/auth/confirm`,
      // The database moves these into the profiles table.
      data: {
        full_name: values.name,
        department_id: values.department,
        date_of_birth: values.birthDate,
        phone,
      },
    },
  });
  if (error) {
    if (error.code === "weak_password") {
      return { attempt, values, errors: { password: "weakPassword" } };
    }
    if (error.code === "email_address_invalid" || error.code === "validation_failed") {
      return { attempt, values, errors: { email: "emailRefused" } };
    }
    return { attempt, values, errors, failure: toFailure(error) };
  }
  // There is a session only when the email check is turned off in Supabase.
  redirect(data.session ? "/" : "/sign-in?notice=checkEmail");
}

export async function signIn(previous: SignInState, formData: FormData): Promise<SignInState> {
  const attempt = previous.attempt + 1;
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { attempt, email, failure: "wrongDetails" };

  const { error } = await (await getDatabase()).auth.signInWithPassword({ email, password });
  if (error) return { attempt, email, failure: toFailure(error) };
  revalidatePath("/", "layout"); // The top bar shows who is signed in.
  redirect("/");
}

export async function signOut() {
  await (await getDatabase()).auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/sign-in");
}

export async function deleteAccount(
  previous: DeleteAccountState,
  formData: FormData,
): Promise<DeleteAccountState> {
  const attempt = previous.attempt + 1;
  const user = await requireUser();
  const password = String(formData.get("password") ?? "");
  if (!user.email || !password) return { attempt, failure: "wrongDetails" };

  // The database deletes an account only right after its password was entered.
  const confirmed = getSeparateDatabase();
  const { error } = await confirmed.auth.signInWithPassword({ email: user.email, password });
  if (error) return { attempt, failure: toFailure(error) };

  // The photo goes first, because nobody can remove it once the account is gone.
  if (!(await deletePhoto(user.id, confirmed))) {
    await confirmed.auth.signOut({ scope: "local" });
    return { attempt, failure: "unavailable" };
  }
  const { error: deleteError } = await confirmed.rpc("delete_account");
  if (deleteError) {
    console.error("Could not delete the account", deleteError);
    await confirmed.auth.signOut({ scope: "local" });
    return { attempt, failure: "unavailable" };
  }
  await (await getDatabase()).auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/sign-in?notice=deleted");
}
