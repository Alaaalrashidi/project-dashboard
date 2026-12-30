import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { PHOTO_TYPE } from "./photo";
import { getDatabase } from "./supabase";

/** The private bucket. Its rules in Supabase decide who can see and change each photo. */
const BUCKET = "profile-photos";
const fileOf = (userId: string) => `${userId}.jpg`;

/** Turns the database's "id?v=version" into an address on this site. */
export function toPhotoUrl(photo: string | null) {
  return photo && `/photos/${photo}`;
}

/** Null when there is no photo, or when this person may not see it. */
export async function readPhoto(userId: string): Promise<Blob | null> {
  const { data } = await (await getDatabase()).storage.from(BUCKET).download(fileOf(userId));
  return data;
}

export async function writePhoto(userId: string, photo: Blob): Promise<boolean> {
  const { error } = await (await getDatabase()).storage
    .from(BUCKET)
    .upload(fileOf(userId), photo, { contentType: PHOTO_TYPE, cacheControl: "0", upsert: true });
  if (error) console.error("Could not save the photo", error);
  return !error;
}

export async function deletePhoto(userId: string, database?: SupabaseClient): Promise<boolean> {
  const { error } = await (database ?? (await getDatabase())).storage
    .from(BUCKET)
    .remove([fileOf(userId)]);
  if (error) console.error("Could not remove the photo", error);
  return !error;
}
