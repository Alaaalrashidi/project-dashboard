import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { databaseSettings, sessionCookieOptions } from "./lib/supabase-settings";

const openPaths = ["/sign-in", "/sign-up", "/auth/confirm"];

/** Keeps the sign-in fresh, and sends everyone else to the sign-in page. */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  let signedIn = false;

  try {
    const { url, key } = databaseSettings();
    const supabase = createServerClient(url, key, {
      cookieOptions: sessionCookieOptions,
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(changes, headers) {
          for (const { name, value } of changes) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of changes) response.cookies.set(name, value, options);
          for (const [name, value] of Object.entries(headers)) response.headers.set(name, value);
        },
      },
    });
    const { data } = await supabase.auth.getClaims();
    signedIn = Boolean(data?.claims);
  } catch (error) {
    // Stay closed when the sign-in cannot be checked.
    console.error("Could not check the sign-in", error);
  }

  const { pathname } = request.nextUrl;
  if (signedIn || openPaths.includes(pathname)) return response;

  const refusal = pathname.startsWith("/api/")
    ? NextResponse.json({ error: "Sign in first" }, { status: 401 })
    : NextResponse.redirect(new URL("/sign-in", request.url), 303);
  for (const cookie of response.cookies.getAll()) refusal.cookies.set(cookie);
  return refusal;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|icon.svg).*)"],
};
