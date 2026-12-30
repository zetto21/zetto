import { countdownTarget, type CountdownPresence, type Greeting } from "../event";

const leaseDuration = 90_000;
const maxCharacters = 12;
const greetingWindow = 6500;
const greetingCooldown = 2000;
const presence = globalThis as typeof globalThis & {
  countdownVisitors?: Map<string, { until: number; left: boolean; greeting?: Greeting }>;
};
const visitors = presence.countdownVisitors ??= new Map();
const visitorId = /^[a-f0-9]{32}$/;

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  if (
    !payload || typeof payload !== "object" ||
    !("id" in payload) || typeof payload.id !== "string" || !visitorId.test(payload.id) ||
    !("action" in payload) || (payload.action !== "join" && payload.action !== "leave" && payload.action !== "greet")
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
  const previous = visitors.get(payload.id);
  if (!previous?.left) {
    let greeting = previous?.greeting;
    if (payload.action === "greet" && (!greeting || now - greeting.at >= greetingCooldown)) {
      greeting = { kind: now >= Date.parse(countdownTarget) ? "bow" : "wave", at: now };
    }
    visitors.set(payload.id, { until: now + leaseDuration, left: false, greeting });
  }

  let total = 0;
  const greetingCharacters: CountdownPresence["characters"] = [];
  const idleCharacters: CountdownPresence["characters"] = [];
  for (const [id, visitor] of visitors) {
    if (visitor.left) continue;
    total++;
    if (visitor.greeting && now - visitor.greeting.at < greetingWindow) {
      if (greetingCharacters.length < maxCharacters) greetingCharacters.push({ id, greeting: visitor.greeting });
    } else if (idleCharacters.length < maxCharacters) {
      idleCharacters.push({ id });
    }
  }

  const characters = greetingCharacters.concat(idleCharacters).slice(0, maxCharacters);
  return Response.json({ total, characters } satisfies CountdownPresence, {
    headers: { "Cache-Control": "no-store" },
  });
}
