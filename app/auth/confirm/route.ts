import { NextResponse, type NextRequest } from "next/server";
import { getDatabase } from "@/lib/supabase";

/** The link in the confirmation email ends here. */
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  let path = "/sign-in?notice=linkFailed";
  if (code) {
    const { error } = await (await getDatabase()).auth.exchangeCodeForSession(code);
    // The email is confirmed by now. Another browser just has to sign in itself.
    path = error ? "/sign-in?notice=confirmed" : "/";
  }
  return NextResponse.redirect(new URL(path, request.url));
}
