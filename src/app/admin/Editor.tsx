"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { Post } from "@/lib/blog";
import { changePost } from "./actions";
import { parseBody } from "./body";

export function Editor({post, categories}: {post?: Post; categories:string[]}) {
  const [error, submit, pending] = useActionState(changePost, "");
  const [title, setTitle] = useState(post?.title ?? "");
  const [category, setCategory] = useState(post?.category ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [body, setBody] = useState(post?.sections.map(s => [
    s.heading && "## "+s.heading, ...s.paragraphs
  ].filter(Boolean).join("\n\n")).join("\n\n") ?? "");
  const [preview, setPreview] = useState(false);

  return (
    <form action={submit} onSubmit={event => {
      const action = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
      if (action === "delete" && !confirm("이 글을 삭제할까요? 삭제하면 복구할 수 없습니다.")) event.preventDefault();
    }}>
      <input type="hidden" name="slug" value={post?.slug ?? ""} />
      <input type="hidden" name="version" value={post?.version ?? 0} />
      <div className="admin-bar">
        <Link href="/admin">‹ 글 관리</Link>
        <button type="button" onClick={()=>setPreview(!preview)}>{preview ? "편집하기" : "미리보기"}</button>
      </div>
      <div hidden={preview}>
        <label>제목<input name="title" maxLength={120} value={title} onChange={e=>setTitle(e.target.value)} /></label>
        <label>카테고리<input name="category" list="categories" placeholder="일상" maxLength={24} value={category} onChange={e=>setCategory(e.target.value)} /></label>
        <datalist id="categories">{categories.map(c=><option key={c} value={c} />)}</datalist>
        <label>요약<input name="excerpt" maxLength={300} placeholder="비워 두면 본문 첫 부분을 사용합니다." value={excerpt} onChange={e=>setExcerpt(e.target.value)} /></label>
        <label>본문<textarea name="body" maxLength={60000} rows={14} placeholder="소제목은 줄 앞에 ## 을 붙여 주세요." value={body} onChange={e=>setBody(e.target.value)} /></label>
      </div>
      {preview && <article className="my-10 space-y-5">
        <small>{category || "일상"}</small>
        <h1 className="text-display font-bold">{title || "제목 없음"}</h1>
        <p>{excerpt || body.replace(/^## /gm,"").slice(0,100)}</p>
        {parseBody(body).map((s,i)=><section key={i} className="space-y-4">
          {s.heading && <h2 className="text-headline font-semibold">{s.heading}</h2>}
          {s.paragraphs.map((p,j)=><p key={j}>{p}</p>)}
        </section>)}
      </article>}
      {error && <p role="alert">{error}</p>}
      <fieldset disabled={pending} className="admin-bar">
        <button name="action" value="draft">{post?.published ? "비공개로 전환" : "임시 저장"}</button>
        {post && <button name="action" value="delete">삭제</button>}
        <button className="save" name="action" value="publish">{pending ? "처리 중…" : post?.published ? "수정 완료" : "공개하기"}</button>
      </fieldset>
    </form>
  );
}
