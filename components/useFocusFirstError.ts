import { useEffect, useRef } from "react";

/** After a rejected submit, takes the person to the first field to fix. */
export function useFocusFirstError(attempt: number) {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (attempt > 0) form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);
  return form;
}
