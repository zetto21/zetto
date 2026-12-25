import { Bone, SkeletonPage } from "@/components/Skeleton";

export default function Loading() {
  return (
    <SkeletonPage path="/">
      <div className="hero">
        <div className="w-full">
          <Bone className="h-10 w-3/5 max-md:mx-auto md:h-14" />
          <Bone className="mt-4 h-10 w-4/5 max-md:mx-auto md:h-14" />
          <Bone className="mt-8 h-5 w-3/5 max-md:mx-auto" />
          <Bone className="mt-3 h-5 w-1/2 max-md:mx-auto" />
          <div className="actions">
            <Bone className="h-11 w-36 rounded-full" />
            <Bone className="h-5 w-20" />
          </div>
        </div>
        <div className="hero-photo"><Bone className="size-full rounded-none" /></div>
      </div>
    </SkeletonPage>
  );
}
