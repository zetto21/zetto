"use client";

import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { ContactIcon } from "@/components/ContactIcon";

const pages = [["소개", "/"], ["프로젝트", "/projects"], ["이력", "/background"], ["글", "/blog"]];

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
  const path = usePathname();
  return (
    <div className="site">
      <header className="mast">
        <nav aria-label="주 메뉴">
          <Link className="wordmark" href="/">{profile.name}</Link>
          {pages.map(([name, href]) => (
            <Link key={href} href={href} aria-current={path === href || (href === "/blog" && path.startsWith("/writing/")) ? "page" : undefined}>{name}</Link>
          ))}
          <Link className="pdf-link" href="/print" aria-label="포트폴리오 PDF">PDF</Link>
          <button type="button" className="theme-button" onClick={toggleTheme}>
            <span className="day-only"><Moon size={18} aria-hidden /><span className="sr-only">다크 모드로 전환</span></span>
            <span className="night-only"><Sun size={19} aria-hidden /><span className="sr-only">라이트 모드로 전환</span></span>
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
