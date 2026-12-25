import type { Metadata } from "next";
import { PageEntrance } from "@/components/MotionPrimitives";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "프로젝트",
  description: `${profile.koreanName}의 대표 프로젝트와 주요 기능`,
};

export default function ProjectsPage() {
  return (
    <SiteShell>
      <PageEntrance className="max-w-[960px]">
        <header className="mb-10 md:mb-12 space-y-2">
          <h1 className="text-display font-semibold text-zinc-950">프로젝트</h1>
          <p className="text-[14.5px] text-zinc-600">
            개발 중인 일상캘린더와 ‘다중 라이브 알림’을 소개합니다.
          </p>
        </header>

        <ProjectsShowcase projects={profile.projects} />
      </PageEntrance>
    </SiteShell>
  );
}
