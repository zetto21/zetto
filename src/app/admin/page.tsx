import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { listPosts } from "@/lib/blog";
import { ContactIcon } from "@/components/ContactIcon";
import { isAdmin, githubConfig } from "@/lib/admin";
import { login, logout } from "./actions";
import { Editor } from "./Editor";
import "./admin.css";

export const metadata = { title:"글 관리", robots:{index:false, follow:false} };

export default function Admin({ searchParams }: PageProps<"/admin">) {
  return (
    <SiteShell>
      <Suspense fallback={<p role="status">로그인 상태를 확인하고 있어요.</p>}>
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </SiteShell>
  );
}

async function AdminContent({ searchParams }: Pick<PageProps<"/admin">, "searchParams">) {
  await connection();
  const { edit, done, error } = await searchParams;
  if (!await isAdmin()) return (
      <form action={login} className="admin max-w-sm">
        <h1>관리자 로그인</h1>
        <p className="my-5 text-zinc-600">관리자 GitHub 계정으로 로그인해 주세요.</p>
        {error && <p role="alert">{error === "denied" ? "관리 권한이 없는 계정입니다." : "로그인을 완료하지 못했어요. 다시 시도해 주세요."}</p>}
        {githubConfig() ? (
          <button className="save w-full">
            <span className="flex items-center justify-center gap-2"><ContactIcon label="GitHub" />GitHub로 로그인</span>
          </button>
        ) : <p role="status">GitHub 로그인 설정이 필요합니다.</p>}
      </form>
  );
  const posts = await listPosts(true);
  const post = posts.find(p=>p.slug === edit);
  if (edit && edit !== "new" && !post) notFound();
  return (
      <div className="admin max-w-3xl">
        {edit ? <Editor key={String(edit)} post={post} categories={[...new Set(posts.map(p=>p.category))]} /> :
          <>
            <div className="admin-bar">
              <h1>글 관리</h1>
              <form action={logout}><button>로그아웃</button></form>
              <Link className="save" href="/admin?edit=new">새 글 쓰기</Link>
            </div>
            {done && <p role="status">{done==="delete"?"삭제했습니다.":done==="draft"?"비공개로 저장했습니다.":"공개했습니다."}</p>}
            {!posts.length && <p>첫 글을 작성해 보세요.</p>}
            {posts.map(p=>(
              <Link key={p.slug} className="post-preview" href={{pathname:"/admin",query:{edit:p.slug}}}>
                <small>{p.published?"공개":"임시 저장"} · {p.category} · {p.date}</small>
                <h2>{p.title}</h2>
              </Link>
            ))}
          </>}
      </div>
  );
}
