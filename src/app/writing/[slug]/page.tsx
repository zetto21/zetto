import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageEntrance } from "@/components/MotionPrimitives";
import { SiteShell } from "@/components/SiteShell";
import { listPosts } from "@/lib/blog";
import { connection } from "next/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  await connection();
  const articles = await listPosts();
  const article = articles.find(a=>a.slug === slug);
  if (!article) {
    return { title: "글을 찾을 수 없습니다" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connection();
  const articles = await listPosts();
  const article = articles.find(a=>a.slug === slug);

  if (!article) {
    notFound();
  }

  const currentIndex = articles.findIndex((item) => item.slug === article.slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <SiteShell>
      <PageEntrance className="max-w-[740px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-meta text-zinc-600 hover:text-zinc-900 transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>글 목록으로</span>
        </Link>

        <article>
          <header className="pb-8 border-b border-zinc-200 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="ui-chip font-mono text-[11px] text-brand bg-brand-soft">
                {article.category}
              </span>
              <span className="font-mono text-[12px] text-zinc-600 tabular-nums">
                {article.date}
              </span>
              <span className="text-zinc-700">·</span>
              <span className="font-mono text-[12px] text-zinc-600">
                {article.readingTime}
              </span>
            </div>

            <h1 className="text-display font-semibold text-zinc-950">
              {article.title}
            </h1>

            <p className="text-[15.5px] leading-[1.8] text-zinc-600">
              {article.excerpt}
            </p>
          </header>

          <div className="py-10 space-y-10">
            {article.sections.map((section, index) => (
              <section key={index} className="space-y-4">
                {section.heading && <h2 className="text-headline font-semibold text-zinc-900">
                  {section.heading}
                </h2>}
                {section.paragraphs.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-[15.5px] leading-[1.9] text-zinc-700"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.code && (
                  <figure className="mt-4 rounded-2xl bg-[#1a1a1d] border border-white/[0.06] overflow-hidden">
                    <figcaption className="px-4 py-2.5 border-b border-white/[0.06] font-mono text-[11px] text-zinc-600">
                      {section.code.label}
                    </figcaption>
                    <pre className="p-4 overflow-x-auto font-mono text-[13px] leading-relaxed text-zinc-200">
                      <code>{section.code.content}</code>
                    </pre>
                  </figure>
                )}
              </section>
            ))}
          </div>

          <nav
            aria-label="다른 글 이동"
            className="pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <div>
              {prevArticle && (
                <Link
                  href={`/writing/${prevArticle.slug}`}
                  className="ui-surface ui-surface-interactive block p-4 space-y-1"
                >
                  <span className="font-mono text-[11px] text-zinc-600">
                    ← 이전 글
                  </span>
                  <div className="text-[14px] font-medium text-zinc-200 line-clamp-1">
                    {prevArticle.title}
                  </div>
                </Link>
              )}
            </div>
            <div>
              {nextArticle && (
                <Link
                  href={`/writing/${nextArticle.slug}`}
                  className="ui-surface ui-surface-interactive block p-4 space-y-1 sm:text-right"
                >
                  <span className="font-mono text-[11px] text-zinc-600">
                    다음 글 →
                  </span>
                  <div className="text-[14px] font-medium text-zinc-200 line-clamp-1">
                    {nextArticle.title}
                  </div>
                </Link>
              )}
            </div>
          </nav>
        </article>
      </PageEntrance>
    </SiteShell>
  );
}
