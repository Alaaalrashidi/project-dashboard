"use client";

import { useState } from "react";
import type { Language } from "@/lib/i18n";
import { FormField } from "./FormField";
import { HijriDateText } from "./HijriDateText";

type Props = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  defaultValue: string;
  language: Language;
};

/** A date picker that shows the weekday and Hijri date of the chosen day. */
export function DateField({ language, ...field }: Props) {
  const [date, setDate] = useState(field.defaultValue);

  return (
    <FormField {...field} type="date" onValueChange={setDate}>
      <HijriDateText date={date} language={language} />
    </FormField>
  );
}
