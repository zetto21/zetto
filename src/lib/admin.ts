import "server-only";
import { cookies } from "next/headers";
import { createHmac, randomBytes } from "node:crypto";
import { readRows, writeRows } from "./blog";

export const cookieName = "zetto-admin";
export const flowCookie = "zetto-github";
export const callbackPath = "/admin/github/callback";

export function githubConfig() {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const secret = process.env.GITHUB_CLIENT_SECRET;
  if (!clientId || !secret) return null;
  const origin = new URL(process.env.ADMIN_ORIGIN || "http://localhost:3000");
  const secure = origin.protocol === "https:";
  if (!secure && origin.hostname !== "localhost" && origin.hostname !== "127.0.0.1") return null;
  return { clientId, secret, secure, callback: new URL(callbackPath, origin).href };
}

export function sessionId(token: string) {
  return createHmac("sha256", process.env.GITHUB_CLIENT_SECRET!).update("github:59829688:"+token).digest("hex");
}
export async function isAdmin() {
  const token = (await cookies()).get(cookieName)?.value;
  return Boolean(token && githubConfig() &&
    (await readRows("SELECT id FROM sessions WHERE id=? AND expires>?", sessionId(token), Date.now()))[0]);
}

export async function createSession(secure: boolean) {
  const token = randomBytes(32).toString("hex");
  const maxAge = 8 * 3600;
  await writeRows("DELETE FROM sessions WHERE expires<=?", Date.now());
  await writeRows("INSERT INTO sessions VALUES (?,?)", sessionId(token), Date.now()+maxAge*1000);
  (await cookies()).set(cookieName, token, {
    httpOnly: true, sameSite: "lax", secure, maxAge, path: "/admin",
  });
}
