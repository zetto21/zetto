import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { callbackPath, createSession, flowCookie, githubConfig } from "@/lib/admin";

export async function GET(request: Request) {
  const config = githubConfig();
  const jar = await cookies();
  const [state, verifier] = jar.get(flowCookie)?.value.split(".") ?? [];
  jar.delete({ name: flowCookie, path: callbackPath });
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (!config || !code || !verifier || !state || state !== url.searchParams.get("state")) {
    redirect("/admin?error=login");
  }

  let allowed = false;
  try {
    const token = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST", headers: { Accept: "application/json" },
      body: new URLSearchParams({
        client_id: config.clientId, client_secret: config.secret,
        redirect_uri: config.callback, code, code_verifier: verifier,
      }),
      cache:"no-store", signal:AbortSignal.timeout(10000),
    });
    const { access_token } = await token.json();
    if (!token.ok || !access_token) throw new Error("OAuth failed");
    const user = await fetch("https://api.github.com/user", {
      headers: { Authorization: "Bearer "+access_token, Accept:"application/vnd.github+json" },
      cache:"no-store", signal:AbortSignal.timeout(10000),
    });
    if (!user.ok) throw new Error("Profile unavailable");
    const identity = await user.json();
    allowed = identity.id === 59829688 && identity.login === "zetto21";
  } catch {
    redirect("/admin?error=login");
  }
  if (!allowed) redirect("/admin?error=denied");
  await createSession(config.secure);
  redirect("/admin");
}
