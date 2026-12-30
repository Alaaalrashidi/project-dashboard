"use client";

import { useRef, useState, useTransition } from "react";
import { getDictionary, type Language } from "@/lib/i18n";
import { PHOTO_MAX_BYTES, toSquarePhoto } from "@/lib/photo";
import { removePhoto, savePhoto } from "@/lib/photo-actions";
import type { Role } from "@/lib/projects";
import { Avatar } from "./Avatar";
import { Notice } from "./Notice";
import buttons from "./Button.module.css";
import styles from "./ProfilePhoto.module.css";

type Props = { language: Language; name: string; photo: string | null; role: Role };
type Result = "saved" | "removed" | "notPicture" | "failed";

/** Shows the person's own photo, with buttons to add, change or remove it. */
export function ProfilePhoto({ language, name, photo, role }: Props) {
  const [result, setResult] = useState<Result>();
  const [pending, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const { photo: text, account } = getDictionary(language);

  function run(work: () => Promise<Result>) {
    setResult(undefined);
    startTransition(async () => {
      const next = await work().catch((): Result => "failed");
      startTransition(() => setResult(next));
    });
  }

  async function upload(file: File): Promise<Result> {
    const small = await toSquarePhoto(file);
    if (!small || small.size > PHOTO_MAX_BYTES) return "notPicture";
    const formData = new FormData();
    formData.set("photo", small, "photo.jpg");
    return (await savePhoto(formData)) ? "saved" : "failed";
  }

  return (
    <section aria-labelledby="photo-title" className={styles.area}>
      <Avatar name={name} photo={photo} size="large" />
      <div className={styles.text}>
        <h2 id="photo-title" className={styles.title}>{text.title}</h2>
        <p className={styles.hint}>{text.whoSees[role]}</p>
        <div className={styles.row}>
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = ""; // The same file can be chosen again.
              if (file) run(() => upload(file));
            }}
          />
          <button
            type="button"
            disabled={pending}
            onClick={() => input.current?.click()}
            className={buttons.button}
          >
            {pending ? account.working : photo ? text.change : text.upload}
          </button>
          {photo && (
            <button
              type="button"
              disabled={pending}
              onClick={() => run(async () => ((await removePhoto()) ? "removed" : "failed"))}
              className={`${buttons.button} ${buttons.plain}`}
            >
              {text.remove}
            </button>
          )}
        </div>
        {result && (
          <Notice kind={result === "saved" || result === "removed" ? "success" : "error"}>
            {text.results[result]}
          </Notice>
        )}
      </div>
    </section>
  );
}
