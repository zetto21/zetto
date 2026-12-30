import type { Metadata } from "next";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/data/profile";
import { listPosts } from "@/lib/blog";

export const metadata: Metadata = {
  openGraph: {
    title: `앱 개발자 ${profile.koreanName} · ${profile.name}`,
    description: "일상캘린더와 다중 라이브 알림을 만드는 앱 개발자의 포트폴리오입니다.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default async function AboutPage() {
  await connection();
  const articles = await listPosts().catch((error: unknown) => {
    if (!(error instanceof Error) || !("code" in error) || error.code !== "ECONNREFUSED") {
      throw error;
    }
    console.warn("홈 최근 글을 불러오지 못했습니다. PostgreSQL 연결이 거부되었습니다.");
    return null;
  });
  return (
    <SiteShell>
      <section className="hero">
        <div>
          <h1>안녕하세요.<br />앱 개발자 {profile.koreanName}입니다.</h1>
          <p>일정을 관리하는 일상캘린더와<br />디스코드 앱 ‘다중 라이브 알림’을 만들고 있어요.</p>
          <div className="actions">
            <Link className="primary" href="/projects">프로젝트 보기</Link>
            <Link href="/background">이력 보기 <ChevronRight size={17} /></Link>
          </div>
        </div>
        <div className="hero-photo">
          <Image src={profile.dailyPhoto} width={1180} height={1572} sizes="(max-width: 720px) 100vw, 580px" preload alt="야외에서 찍은 제토의 일상 사진" />
        </div>
      </section>
      <section className="chapter">
        <h2>만들고 있는 앱</h2>
        {profile.projects.map(p => (
          <Link key={p.id} className="work-row" href={`/projects#${p.id}`}>
            {p.logoUrl && <Image src={p.logoUrl} alt="" width={84} height={84} />}
            <div><h3>{p.title}</h3><p>{p.subtitle}</p></div>
            <ChevronRight />
          </Link>
        ))}
      </section>
      <section className="about-strip">
        <div className="chapter about-content">
          <h2>{profile.koreanName}로 활동하는 {profile.realName}입니다.</h2>
          <p>{profile.summaryLead}</p>
          <p>{profile.aboutBio[0]}</p>
          <p>{profile.aboutBio[1]}</p>
          <Link href="/background">이력 보기 ›</Link>
        </div>
      </section>
      <section className="chapter">
        <h2>최근 글</h2>
        {articles === null && <p>최근 글을 잠시 불러올 수 없어요.</p>}
        {articles?.slice(0, 3).map(a => (
          <Link key={a.slug} className="work-row" href={`/writing/${a.slug}`}>
            <div><small>{a.date}</small><h3>{a.title}</h3></div><ChevronRight />
          </Link>
        ))}
        <Link href="/blog">모든 글 보기 ›</Link>
      </section>
    </SiteShell>
  );
}
