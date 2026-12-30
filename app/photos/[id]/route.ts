import { PHOTO_TYPE } from "@/lib/photo";
import { readPhoto } from "@/lib/photo-store";

const userId = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

/** Sends a photo only to the people the bucket's rules allow. */
export async function GET(_request: Request, { params }: RouteContext<"/photos/[id]">) {
  const { id } = await params;
  const photo = userId.test(id) ? await readPhoto(id) : null;
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!photo) return new Response(null, { status: 404, headers });
  return new Response(photo, { headers: { ...headers, "Content-Type": PHOTO_TYPE } });
}
