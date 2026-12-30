/** Shared by proxy.ts and the pages. */
export function databaseSettings() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Add SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY to .env.local");
  return { url, key };
}

/** Scripts in the browser never need the sign-in cookies, so hide them. */
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;
