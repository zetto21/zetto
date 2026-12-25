"use client";

import Image from "next/image";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { SMOOTH_EASE } from "./MotionPrimitives";

interface AccordionRowProps {
  monogram: string;
  logoUrl?: string;
  frameless?: boolean;
  title: string;
  englishTitle?: string;
  period: string;
  subtitle: string;
  bullets: string[];
  link?: {
    label: string;
    href: string;
  };
  defaultOpen?: boolean;
}

/**
 * hsw.im/background 스타일의 확장형 아코디언 이력 카드
 */
export function AccordionRow({
  monogram,
  logoUrl,
  frameless = false,
  title,
  englishTitle,
  period,
  subtitle,
  bullets,
  link,
  defaultOpen = false,
}: AccordionRowProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="ui-surface ui-surface-interactive">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="group/row flex w-full items-start gap-4 px-4 py-4 text-left md:px-5 cursor-pointer"
      >
        {frameless && logoUrl ? (
          <Image src={logoUrl} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" />
        ) : (
        <span
          className="ui-thumb font-mono text-[13px] font-semibold tracking-tight text-zinc-200 border border-white/[0.06]"
          style={{ width: 44, height: 44 }}
          aria-hidden="true"
        >
          {logoUrl ? <Image src={logoUrl} alt="" width={44} height={44} className="h-full w-full rounded-lg object-contain" /> : monogram}
        </span>
        )}

        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex min-w-0 items-baseline justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="max-w-full shrink-0 truncate text-title font-semibold text-zinc-100">
                {title}
              </span>
              {englishTitle && (
                <span className="hidden min-w-0 truncate text-meta text-zinc-500 sm:inline">
                  {englishTitle}
                </span>
              )}
            </div>
            <span className="shrink-0 whitespace-nowrap font-mono text-[12px] tabular-nums text-zinc-500">
              {period}
            </span>
          </div>
          <p className="mt-0.5 text-meta text-zinc-500">{subtitle}</p>
        </div>

        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.28, ease: SMOOTH_EASE }}
          className="mt-1.5 shrink-0 text-zinc-600 transition-colors duration-200 group-hover/row:text-zinc-300"
          aria-hidden="true"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: SMOOTH_EASE }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-5 md:pl-[80px] md:pr-12">
              <ul className="space-y-1.5">
                {bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-3.5 text-[14px] leading-relaxed text-zinc-400 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-zinc-600"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              {link && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-control font-medium whitespace-nowrap"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
