"use server";

import { randomBytes, randomUUID, createHash } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { readRows, writeRows } from "@/lib/blog";
import { isAdmin, cookieName, sessionId, githubConfig, flowCookie, callbackPath } from "@/lib/admin";
import { parseBody } from "./body";

export async function login() {
  const config = githubConfig();
  if (!config) redirect("/admin?error=config");
  const state = randomBytes(32).toString("hex");
  const verifier = randomBytes(32).toString("base64url");
  (await cookies()).set(flowCookie, state+"."+verifier, {
    httpOnly:true, sameSite:"lax", secure:config.secure, maxAge:600, path:callbackPath,
  });
  const params = new URLSearchParams({
    client_id: config.clientId, redirect_uri: config.callback, state, login:"zetto21",
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256", scope:"",
  });
  redirect("https://github.com/login/oauth/authorize?"+params);
}

export async function logout() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token && githubConfig()) await writeRows("DELETE FROM sessions WHERE id=?", sessionId(token));
  jar.delete({name: cookieName, path: "/admin"});
  redirect("/admin");
}

export async function changePost(_: string, data: FormData) {
  if (!await isAdmin()) return "로그인이 만료됐어요. 새 탭에서 로그인한 뒤 다시 저장해 주세요.";
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const slug = value("slug");
  const version = Number(value("version"));
  const action = value("action");
  if (!["publish","draft","delete"].includes(action)) return "작업을 선택해 주세요.";
  const conflict = "글이 이미 변경되었어요. 내용을 복사한 뒤 다시 열어 주세요.";
  if (action === "delete") {
    if (!await writeRows("DELETE FROM posts WHERE slug=? AND version=?", slug,version)) return conflict;
  } else {
    const title = value("title"), body = value("body"), category = value("category") || "일상";
    const published = action === "publish";
    if (!title || (published && !body)) return "제목과 본문을 입력해 주세요.";
    if (category === "전체" || title.length>120 || category.length>24 || body.length>60000 || value("excerpt").length>300) return "입력 길이를 확인해 주세요. ‘전체’는 카테고리 이름으로 사용할 수 없습니다.";
    const previous = (await readRows("SELECT article,published FROM posts WHERE slug=?",slug))[0];
    const date = previous && (previous.published || !published)
      ? JSON.parse(String(previous.article)).date
      : new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Seoul"}).format(new Date()).replaceAll("-", ".");
    const id = slug || randomUUID();
    const article = JSON.stringify({
      slug:id, title, category, date, sections:parseBody(body),
      excerpt:value("excerpt") || body.replace(/^## /gm,"").slice(0,100),
      readingTime:Math.max(1,Math.ceil(body.length/500))+"분",
    });
    if (slug) {
      if (!await writeRows("UPDATE posts SET article=?,published=?,version=version+1 WHERE slug=? AND version=?",article,Number(published),slug,version)) return conflict;
    } else {
      await writeRows("INSERT INTO posts (slug,article,published) VALUES (?,?,?)",id,article,Number(published));
    }
  }
  revalidatePath("/", "layout");
  redirect("/admin?done="+action);
}
