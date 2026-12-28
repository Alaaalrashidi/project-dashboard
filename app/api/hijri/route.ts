import type { NextRequest } from "next/server";
import { fetchHijriDate } from "@/lib/hijri";
import { isRealDate } from "@/lib/project-form";

/** GET /api/hijri?date=2026-12-27 */
export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date") ?? "";
  if (!isRealDate(date)) return Response.json({ error: "Invalid date" }, { status: 400 });

  try {
    return Response.json(await fetchHijriDate(date), {
      headers: { "Cache-Control": "public, max-age=86400" },
    });
  } catch (error) {
    console.error("Could not get the Hijri date", error);
    return Response.json({ error: "Hijri date unavailable" }, { status: 502 });
  }
}
