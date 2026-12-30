"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { ContactIcon } from "@/components/ContactIcon";

const pages = [["소개", "/"], ["프로젝트", "/projects"], ["이력", "/background"], ["글", "/blog"], ["카운트다운", "/countdown"]];

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const next = dark ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("zetto-theme", next);
  } catch {
    // Keep the current page usable when storage is disabled.
  }
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <SiteFrame path={usePathname()}>{children}</SiteFrame>;
}

/** Takes the path as a prop so loading fallbacks can be prerendered without reading the URL. */
export function SiteFrame({ path, children }: { path: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="site">
      <header className="mast" ref={header}>
        <nav aria-label="주 메뉴">
          <Link className="wordmark" href="/">{profile.name}</Link>
          <div id="site-menu" className="mast-links" data-open={open} onClick={() => setOpen(false)}>
            {pages.map(([name, href]) => (
              <Link key={href} href={href} aria-current={path === href || (href === "/blog" && path.startsWith("/writing/")) ? "page" : undefined}>{name}</Link>
            ))}
            <Link className="pdf-link" href="/print" aria-label="포트폴리오 PDF">PDF</Link>
          </div>
          <button type="button" className="theme-button" onClick={toggleTheme}>
            <span className="day-only"><Moon size={18} aria-hidden /><span className="sr-only">다크 모드로 전환</span></span>
            <span className="night-only"><Sun size={19} aria-hidden /><span className="sr-only">라이트 모드로 전환</span></span>
          </button>
          <button ref={menuButton} type="button" className="menu-button" aria-expanded={open} aria-controls="site-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setOpen(!open)}>
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </nav>
      </header>
      <main className={path === "/" ? "home" : "inside"}>{children}</main>
      <footer className="site-end">
        <span>©2026 taeyeol Ryu. All rights reserved.</span>
        <nav aria-label="연락처">
          {profile.links.map(link => (
            <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel="noreferrer">
              <ContactIcon label={link.label} />
              {link.external ? link.label : link.display}
            </a>
          ))}
        </nav>
        <Link href="/print">포트폴리오 PDF ↗</Link>
      </footer>
    </div>
  );
}
