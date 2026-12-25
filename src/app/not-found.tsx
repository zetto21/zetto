import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="max-w-[520px] py-16 space-y-5">
        <div className="ui-label text-brand">404 · Not Found</div>
        <h1 className="text-display font-semibold text-zinc-950">
          페이지를 찾을 수 없습니다.
        </h1>
        <p className="text-[15px] leading-relaxed text-zinc-600">
          요청하신 주소가 변경되었거나 존재하지 않습니다. 홈으로 돌아가 다른
          페이지를 둘러보세요.
        </p>
        <div className="pt-2">
          <Link href="/" className="ui-control font-medium">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>홈으로 돌아가기</span>
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
