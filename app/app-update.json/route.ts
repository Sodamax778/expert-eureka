import version from "./version.json";
import siteVersion from "./site-version.json";
export const dynamic = "force-dynamic";
export function GET(request: Request) {
  const manifest = new URL(request.url).searchParams.get("channel") === "site" ? siteVersion : version;
  return Response.json(manifest, { headers: { "Cache-Control": "no-store, max-age=0", "X-Content-Type-Options": "nosniff" } });
}
