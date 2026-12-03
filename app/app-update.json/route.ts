// Public APK distribution is disabled. Keep webpage features independent.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const headers = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

export function GET() {
  return new Response(null, { status: 404, headers });
}

export function HEAD() {
  return GET();
}
