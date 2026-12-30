"use server";

import { revalidatePath } from "next/cache";
import { PHOTO_MAX_BYTES } from "./photo";
import { deletePhoto, writePhoto } from "./photo-store";
import { requireUser } from "./session";

/** Every JPEG file starts with these bytes. */
const JPEG_START = [0xff, 0xd8, 0xff];

/** Saves the signed-in person's own photo. False when it could not be saved. */
export async function savePhoto(formData: FormData): Promise<boolean> {
  const user = await requireUser();
  const photo = formData.get("photo");
  if (!(photo instanceof Blob) || photo.size > PHOTO_MAX_BYTES) return false;
  const start = new Uint8Array(await photo.slice(0, JPEG_START.length).arrayBuffer());
  if (!JPEG_START.every((byte, index) => start[index] === byte)) return false;

  const saved = await writePhoto(user.id, photo);
  if (saved) revalidatePath("/", "layout");
  return saved;
}

/** Removes the signed-in person's own photo. False when it could not be removed. */
export async function removePhoto(): Promise<boolean> {
  const user = await requireUser();
  const removed = await deletePhoto(user.id);
  if (removed) revalidatePath("/", "layout");
  return removed;
}
