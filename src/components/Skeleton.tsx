import type { ReactNode } from "react";
import { SiteFrame } from "@/components/SiteShell";

export function Bone({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} />;
}

export function SkeletonPage({ path, children }: { path: string; children: ReactNode }) {
  return (
    <SiteFrame path={path}>
      <p className="sr-only" role="status">불러오는 중…</p>
      <div aria-hidden className="w-full">{children}</div>
    </SiteFrame>
  );
}

export function PostListSkeleton({ path }: { path: string }) {
  return (
    <SkeletonPage path={path}>
      <Bone className="h-14 w-24" />
      <div className="post-filters">
        <Bone className="h-10 w-16 rounded-full" />
        <Bone className="h-10 w-16 rounded-full" />
        <Bone className="h-10 w-16 rounded-full" />
      </div>
      {[0, 1, 2].map(i => (
        <div key={i} className="post-preview">
          <Bone className="h-4 w-44" />
          <Bone className="my-4 h-8 w-3/5" />
          <Bone className="h-4 w-4/5" />
        </div>
      ))}
    </SkeletonPage>
  );
}
