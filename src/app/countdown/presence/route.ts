const leaseDuration = 90_000;
const maxCharacters = 12;
const presence = globalThis as typeof globalThis & {
  countdownVisitors?: Map<string, { until: number; left: boolean }>;
};
const visitors = presence.countdownVisitors ??= new Map();
const visitorId = /^[a-f0-9]{32}$/;

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  if (
    !payload || typeof payload !== "object" ||
    !("id" in payload) || typeof payload.id !== "string" || !visitorId.test(payload.id) ||
    !("action" in payload) || (payload.action !== "join" && payload.action !== "leave")
  ) {
    return new Response(null, { status: 400 });
  }

  const now = Date.now();
  for (const [id, visitor] of visitors) {
    if (visitor.until <= now) visitors.delete(id);
  }

  if (payload.action === "leave") {
    visitors.set(payload.id, { until: now + leaseDuration, left: true });
    return new Response(null, { status: 204 });
  }

  // A leave request can arrive before an in-flight heartbeat.
  if (!visitors.get(payload.id)?.left) {
    visitors.set(payload.id, { until: now + leaseDuration, left: false });
  }

  let total = 0;
  const characters: string[] = [];
  for (const [id, visitor] of visitors) {
    if (visitor.left) continue;
    total++;
    if (characters.length < maxCharacters) characters.push(id);
  }

  return Response.json({ total, characters }, { headers: { "Cache-Control": "no-store" } });
}
