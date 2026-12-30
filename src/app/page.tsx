import type { Metadata } from "next";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/data/profile";
import { listPosts } from "@/lib/blog";
import { getPlaylistCard, playlistUrl } from "@/lib/spotify-playlist";
import { socialImage } from "@/lib/social-image";
import styles from "./playlist.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const image = await socialImage("/images/portfolio-og.jpg", "앱 개발자 제토의 포트폴리오", "image/jpeg");
  return {
    openGraph: {
      title: `앱 개발자 ${profile.koreanName} · ${profile.name}`,
      description: "일상캘린더와 다중 라이브 알림을 만드는 앱 개발자의 포트폴리오입니다.",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function AboutPage() {
  await connection();
  const playlistRequest = getPlaylistCard();
  const articles = await listPosts().catch((error: unknown) => {
    if (!(error instanceof Error) || !("code" in error) || error.code !== "ECONNREFUSED") {
      throw error;
    }
    console.warn("홈 최근 글을 불러오지 못했습니다. PostgreSQL 연결이 거부되었습니다.");
    return null;
  });
  const playlist = await playlistRequest;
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
      <section className="chapter" aria-labelledby="playlist-title">
        <h2 id="playlist-title">플레이리스트</h2>
        <article className={styles.card}>
          <Image
            className={styles.cover}
            src={playlist.cover}
            unoptimized
            alt=""
            width={300}
            height={300}
          />
          <div className={styles.content}>
            <h3>{playlist.title}</h3>
            <p>개그콘서트 ‘아는 노래’에 나온 곡을 모았어요. 매주 일요일 11시에 나무위키를 확인해 새로 올라온 곡을 플레이리스트에 자동으로 추가합니다.</p>
            <a
              className={styles.open}
              href={playlistUrl}
              aria-label={`${playlist.title} · Spotify에서 열기`}
            >
              Spotify에서 열기 <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </article>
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
