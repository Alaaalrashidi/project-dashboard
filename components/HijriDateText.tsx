"use client";

import { useEffect, useState } from "react";
import type { HijriDate } from "@/lib/hijri";
import { getDictionary, type Language } from "@/lib/i18n";
import { isRealDate } from "@/lib/project-form";
import styles from "./HijriDateText.module.css";

/** `hijri` is null when the lookup for `date` failed. */
type Result = { date: string; hijri: HijriDate | null };

export function HijriDateText({ date, language }: { date: string; language: Language }) {
  const [result, setResult] = useState<Result | null>(null);
  const isReady = isRealDate(date);

  useEffect(() => {
    if (!isReady) return;
    const controller = new AbortController();
    // A short wait, so stepping through days with the arrow keys asks only for the last one.
    const timer = setTimeout(async () => {
      let hijri: HijriDate | null = null;
      try {
        const response = await fetch(`/api/hijri?date=${date}`, { signal: controller.signal });
        if (response.ok) hijri = await response.json();
      } catch {
        // Shown to the engineer as "not available".
      }
      if (!controller.signal.aborted) setResult({ date, hijri });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [date, isReady]);

  const text = getDictionary(language);
  const current = result?.date === date ? result : null;
  const hijri = current?.hijri;

  return (
    <p role="status" className={`${styles.text} ${isReady && hijri ? styles.found : ""}`}>
      {!isReady
        ? text.hijri.prompt
        : !current
          ? text.hijri.loading
          : !hijri
            ? text.hijri.failed
            : `${text.weekdays[hijri.weekday]}${text.hijri.comma} ${hijri.day} ${hijri.month[language]} ${hijri.year} ${text.hijri.era}`}
    </p>
  );
}
