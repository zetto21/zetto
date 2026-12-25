import { Bone, SkeletonPage } from "@/components/Skeleton";

export default function Loading() {
  return (
    <SkeletonPage path="/writing/">
      <div className="max-w-[740px]">
        <Bone className="mb-8 h-5 w-24" />
        <div className="space-y-4 border-b border-zinc-200 pb-8">
          <Bone className="h-7 w-52" />
          <Bone className="h-12 w-4/5" />
          <Bone className="h-5 w-full" />
        </div>
        <div className="space-y-10 py-10">
          {[0, 1].map(i => (
            <div key={i} className="space-y-4">
              <Bone className="h-7 w-2/5" />
              <Bone className="h-4 w-full" />
              <Bone className="h-4 w-full" />
              <Bone className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonPage>
  );
}
