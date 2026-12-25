"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Check, Copy, FileText, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { SMOOTH_EASE } from "./MotionPrimitives";

function SeoulTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 10000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="font-mono tabular-nums">{time} KST</span>;
}

/**
 * hsw.im 매트 다크 톤에 맞춘 인터랙티브 3D 틸트 프로필 카드
 */
export function DarkProfileCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 220, damping: 24, mass: 0.5 });
  const sy = useSpring(py, { stiffness: 220, damping: 24, mass: 0.5 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-3, 3]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["10%", "90%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["10%", "90%"]);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${glowX} ${glowY}, rgba(81, 142, 255, 0.08), transparent 65%)`;

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onPointerLeave() {
    px.set(0);
    py.set(0);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: SMOOTH_EASE }}
        className="relative overflow-hidden rounded-2xl bg-[#1a1a1d] border border-white/[0.06] p-6 md:p-7"
      >
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-6">
          {/* Top Status + Location */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3 py-1 text-[12px] text-zinc-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              <span>{profile.availability}</span>
            </div>

            <div className="inline-flex items-center gap-2 text-[12.5px] text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-zinc-500" />
              <span>{profile.location}</span>
              <span className="text-zinc-700">·</span>
              <SeoulTime />
            </div>
          </div>

          {/* Lead Bio */}
          <div className="space-y-2.5">
            <h1 className="text-display font-semibold text-zinc-50">
              안녕하세요, {profile.koreanRole}{" "}
              <span className="text-brand">{profile.koreanName}</span>입니다.
            </h1>
            <p className="text-[15.5px] leading-[1.75] text-zinc-400 max-w-[62ch]">
              {profile.summaryLead}
            </p>
          </div>

          {/* Core Stats + Stack Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {profile.coreStack.map((tech) => (
              <span key={tech} className="ui-chip font-mono text-[12px]">
                {tech}
              </span>
            ))}
            {profile.cardHighlights.map((stat) => (
              <span
                key={stat.label}
                className="ui-chip text-zinc-300 bg-white/[0.04]"
              >
                <span className="text-zinc-500">{stat.label}</span>
                <span className="font-mono text-[12px] text-zinc-200">
                  {stat.value}
                </span>
              </span>
            ))}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={copyEmail}
              className="ui-control font-medium cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-brand" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
              )}
              <span className="font-mono text-[13px]">
                {copied ? "복사되었습니다" : profile.email}
              </span>
            </button>

            <Link href="/background" className="ui-control font-medium">
              <span>이력 보기</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </Link>

            <Link href="/projects" className="ui-control font-medium">
              <span>프로젝트</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </Link>

            <Link
              href="/print"
              className="ui-control font-medium text-brand hover:text-brand"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>포트폴리오 PDF</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
