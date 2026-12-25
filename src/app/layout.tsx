import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_KR } from "next/font/google";
import { MotionProvider } from "@/components/MotionPrimitives";
import { profile } from "@/data/profile";
import "./globals.css";
import "./site.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.koreanName} · ${profile.name}`,
    template: `%s — ${profile.name}`,
  },
  description: profile.summaryLead,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      suppressHydrationWarning
      className={`${notoSansKr.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("zetto-theme");
            if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
        <link
          rel="stylesheet"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full bg-white text-zinc-900 flex flex-col">
        <MotionProvider>
          <div className="relative flex-1 flex flex-col">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
