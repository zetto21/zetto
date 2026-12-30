import { headers } from "next/headers";

export async function socialImage(path: string, alt: string, type: string) {
  const request = await headers();
  const authority = request.get("x-forwarded-host")?.split(",")[0].trim()
    || request.get("host")
    || "localhost:3000";
  const forwardedProtocol = request.get("x-forwarded-proto")?.split(",")[0].trim();
  const protocol = forwardedProtocol === "http" || forwardedProtocol === "https"
    ? forwardedProtocol
    : /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(authority) ? "http" : "https";
  const host = /^[\w.-]+(?::\d+)?$|^\[[\da-f:]+\](?::\d+)?$/i.test(authority)
    ? authority
    : "localhost:3000";

  return { url: new URL(path, `${protocol}://${host}`), alt, type, width: 1200, height: 630 };
}
