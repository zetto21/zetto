import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FolderKanban, GraduationCap } from "lucide-react";
import { PageEntrance } from "@/components/MotionPrimitives";
import { SectionDivider } from "@/components/SectionDivider";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "이력",
  description: `${profile.koreanName}의 학력과 개발 경험`,
};

export default function BackgroundPage() {
  return (
    <SiteShell>
      <PageEntrance className="max-w-[920px] space-y-12">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-display font-semibold text-zinc-950">이력</h1>
            <p className="mt-2 text-lg">{profile.realName} ({profile.koreanName})</p>
          </div>
          <Image src={profile.avatarUrl} alt="제토 프로필 사진" width={90} height={120} className="rounded-xl" />
        </header>
        <section>
          <SectionDivider icon={<FolderKanban />} label="Experience" koreanLabel="개발 경험" />
          <ul className="space-y-3">
            {profile.experiences.map((app) => (
              <li key={app.id}>
                <Link href={app.link?.href ?? `/projects#${app.id}`} className="ui-surface ui-surface-interactive flex items-start gap-4 p-5">
                  {app.logoUrl && (
                    <Image src={app.logoUrl} alt="" width={44} height={44} className="size-11 shrink-0 rounded-lg" />
                  )}
                  <div className="min-w-0 flex-1 break-keep">
                    <h2 className="text-title font-semibold text-zinc-900">{app.company}</h2>
                    <p className="mt-1 text-sm text-zinc-700">{app.role}</p>
                    <p className="mt-1 text-sm leading-6 text-zinc-600">{app.summary}</p>
                    <p className="mt-1 text-xs tabular-nums text-zinc-600">{app.period}</p>
                  </div>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-zinc-600" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionDivider icon={<GraduationCap />} label="Education" koreanLabel="학력" />
          <ul className="ui-surface divide-y divide-black/10">
            {profile.education.map((edu) => (
              <li key={edu.id} className="flex items-center gap-4 p-5">
                <Image src={edu.logoUrl} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" />
                <div>
                  <h2 className="text-title font-semibold text-zinc-900">{edu.title}</h2>
                  <p className="mt-1 text-meta text-zinc-600">{edu.subtitle}</p>
                  <p className="mt-1 text-xs tabular-nums text-zinc-600">{edu.period}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </PageEntrance>
    </SiteShell>
  );
}
