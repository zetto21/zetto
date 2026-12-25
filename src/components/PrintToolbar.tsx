"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

export function PrintToolbar() {
  return (
    <div className="no-print sticky top-0 z-40 bg-[#111113]/95 backdrop-blur-md border-b border-zinc-800">
      <div className="mx-auto max-w-[210mm] px-4 sm:px-0 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-[13px] text-zinc-400 hover:text-zinc-100 transition-colors inline-flex min-h-11 items-center gap-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span><span className="max-sm:hidden">웹 포트폴리오로 </span>돌아가기</span>
          </Link>
          <span className="hidden md:inline text-zinc-700">|</span>
          <span className="hidden md:inline font-mono text-[11px] text-zinc-500">
            A4 세로
          </span>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-white text-black px-4 py-2 text-xs font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>PDF 인쇄 / 저장</span>
        </button>
      </div>
    </div>
  );
}
