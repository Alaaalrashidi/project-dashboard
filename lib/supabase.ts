import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Connects to the database with the public key. The rules in the database limit
 * it to reading, and to submitting through the submit_project function.
 */
export function getDatabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Add SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to .env.local");

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(10_000) }),
    },
  });
}
