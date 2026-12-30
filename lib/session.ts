import "server-only";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import type { Localized } from "./i18n";
import { getDatabase } from "./supabase";

/** Asks Supabase who is signed in, so a deleted account is refused straight away. */
const getUser = cache(async () => {
  const { data, error } = await (await getDatabase()).auth.getUser();
  if (error && isAuthRetryableFetchError(error)) throw error;
  return data.user;
});

/** Null when nobody is signed in, or when that cannot be checked. */
export async function findUser() {
  await connection(); // Checked on every visit, never while building.
  try {
    return await getUser();
  } catch (error) {
    console.error("Could not check the sign-in", error);
    return null;
  }
}

/** Use at the top of every private page and action. */
export async function requireUser() {
  return (await findUser()) ?? redirect("/sign-in");
}

export type Profile = {
  name: string;
  email: string;
  department: Localized;
  birthDate: string;
  phone: string;
};

type ProfileRow = {
  full_name: string;
  date_of_birth: string;
  phone: string;
  department: { name_en: string; name_ar: string };
};

/** The signed-in person's own details. Null when they cannot be read. */
export async function getProfile(): Promise<Profile | null> {
  const user = await requireUser();
  try {
    const { data } = await (await getDatabase())
      .from("profiles")
      .select("full_name, date_of_birth, phone, department:departments(name_en, name_ar)")
      .eq("id", user.id)
      .single()
      .overrideTypes<ProfileRow, { merge: false }>()
      .throwOnError();
    return {
      name: data.full_name,
      email: user.email ?? "",
      department: { en: data.department.name_en, ar: data.department.name_ar },
      birthDate: data.date_of_birth,
      phone: data.phone,
    };
  } catch (error) {
    console.error("Could not load the profile", error);
    return null;
  }
}
