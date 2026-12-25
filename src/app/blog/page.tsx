import { connection } from "next/server";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { listPosts } from "@/lib/blog";

export const metadata = {
  title: "글",
  description: "제토의 앱 개발 기록과 일상 이야기",
};

export default async function BlogPage({ searchParams }: PageProps<"/blog">) {
  await connection();
  const { category } = await searchParams;
  const articles = await listPosts();
  const categories = ["전체", ...new Set(articles.map(a => a.category))];
  const selected = categories.find(name => name === category) ?? "전체";
  const posts = articles.filter(a => selected === "전체" || a.category === selected);

  return (
    <SiteShell>
      <h1 className="text-display font-bold">글</h1>
      <nav aria-label="글 카테고리" className="post-filters">
        {categories.map(name => (
          <Link key={name} href={name === "전체" ? "/blog" : { pathname: "/blog", query: { category: name } }}
            scroll={false} aria-current={selected === name ? "page" : undefined}>
            {name}
          </Link>
        ))}
      </nav>
      {posts.map(post => (
        <Link key={post.slug} href={`/writing/${post.slug}`} className="post-preview">
          <div>
            <small>{post.category}　·　{post.date}　·　{post.readingTime}</small>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </div>
        </Link>
      ))}
    </SiteShell>
  );
}
