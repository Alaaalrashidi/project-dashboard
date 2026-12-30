import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { databaseSettings, sessionCookieOptions } from "./supabase-settings";

const global = {
  fetch: (input: RequestInfo | URL, init?: RequestInit) =>
    fetch(input, { ...init, cache: "no-store", signal: AbortSignal.timeout(10_000) }),
};

/**
 * Connects to the database as the person who is signed in. The rules in the
 * database decide what they can see and do.
 */
export async function getDatabase() {
  const { url, key } = databaseSettings();
  const store = await cookies();

  return createServerClient(url, key, {
    global,
    cookieOptions: sessionCookieOptions,
    cookies: {
      getAll: () => store.getAll(),
      setAll(changes) {
        try {
          for (const { name, value, options } of changes) store.set(name, value, options);
        } catch {
          // Pages cannot set cookies. proxy.ts already refreshed them for this visit.
        }
      },
    },
  });
}

/** A connection that never touches the visitor's own sign-in. */
export function getSeparateDatabase() {
  const { url, key } = databaseSettings();
  return createClient(url, key, {
    global,
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
