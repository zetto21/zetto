import Image from "next/image";
import type { ReactNode } from "react";
import { PrintToolbar } from "@/components/PrintToolbar";
import { profile } from "@/data/profile";
import { ContactIcon } from "@/components/ContactIcon";
import "./print.css";

export const metadata = { title: `${profile.realName}의 포트폴리오` };

function Sheet({ title, page, children }: { title: string; page: number; children: ReactNode }) {
  return (
    <section className="a4-sheet">
      <header><i>{profile.name}</i><span>{title}</span></header>
      {children}
      <footer><span>{profile.realName}　/　{profile.koreanRole}</span><span>{page}　/　{profile.projects.length + 1}</span></footer>
    </section>
  );
}

export default function PrintReportPage() {
  return (
    <>
      <PrintToolbar />
      <main className="folio">
        <Sheet title="포트폴리오" page={1}>
          <div className="bio">
            <Image src={profile.avatarUrl} alt="제토 프로필 사진" width={84} height={112} loading="eager" unoptimized className="float-right ml-6" />
            <h1>앱 개발자 {profile.realName}({profile.koreanName})입니다.</h1>
            <p>{profile.summaryLead}</p>
            <div className="mt-3 text-xs">
              {profile.links.map(link => (
                <a key={link.label} href={link.href} className="inline-flex items-center gap-1.5">
                  <ContactIcon label={link.label} />{link.display}
                </a>
              ))}
            </div>
          </div>
          <h2>개발 경험</h2>
          {profile.experiences.map(exp => (
            <article key={exp.id}>
              {exp.logoUrl && <Image src={exp.logoUrl} alt="" width={42} height={42} loading="eager" />}
              <div>
                <h3>{exp.company}<small>{exp.period}</small></h3>
                <strong>{exp.role}</strong>
                <p>{exp.summary}</p>
                {exp.link && <a href={exp.link.href}>www.nurisafe.org</a>}
              </div>
            </article>
          ))}
          <h2>학력</h2>
          {profile.education.map(edu => (
            <article key={edu.id}>
              <Image src={edu.logoUrl} alt="" width={42} height={42} loading="eager" />
              <div><h3>{edu.title}<small>{edu.period}</small></h3><p>{edu.subtitle}</p></div>
            </article>
          ))}
        </Sheet>
        {profile.projects.map((p, i) => (
          <Sheet key={p.id} title="프로젝트" page={2 + i}>
            <div className="project-heading">
              {p.logoUrl && <Image src={p.logoUrl} alt="" width={78} height={78} loading="eager" />}
              <h2>{p.title}</h2>
              <small>{[p.role, p.team, p.period].filter(Boolean).join("　·　")}</small>
            </div>
            <p className="intro">{p.overview}</p>
            <dl>
              <dt>주요 기능</dt>
              <dd>{p.features?.map(feature => <p key={feature}>{feature}</p>)}</dd>
              <dt>사용 기술</dt><dd>{p.stack.join(" · ")}</dd>
              <dt>바로가기</dt>
              <dd>
                {p.links.live && <a href={p.links.live}>{new URL(p.links.live).hostname}</a>}
                {p.links.store && <a href={p.links.store}>앱 다운로드</a>}
              </dd>
            </dl>
          </Sheet>
        ))}
      </main>
    </>
  );
}
