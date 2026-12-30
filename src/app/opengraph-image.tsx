import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "앱 개발자 제토의 포트폴리오";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function PortfolioImage() {
  const photo = await readFile(join(process.cwd(), "public", profile.dailyPhoto));
  const photoUrl = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%", alignItems: "center",
      padding: "54px 64px", background: "#f7f8fa", color: "#17191d",
    }}>
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        alignItems: "flex-start", width: 616, height: "100%", padding: "12px 40px 12px 0",
      }}>
        <div style={{ display: "flex", fontSize: 23, color: "#3e526d" }}>{profile.handle}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{
            display: "flex", fontSize: 140, fontWeight: 700, letterSpacing: -9, lineHeight: 1,
          }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 38, color: "#34465d" }}>{profile.role}</div>
        </div>
        <div style={{
          display: "flex", width: "100%", borderTop: "1px solid #cdd5df",
          paddingTop: 23, fontSize: 23, color: "#3e526d",
        }}>
          Projects &nbsp;·&nbsp; Experience &nbsp;·&nbsp; Writing
        </div>
      </div>
      {/* ImageResponse renders a data URI directly into the share image. */}
      <img alt="" src={photoUrl} width={456} height={522}
        style={{ objectFit: "cover", objectPosition: "50% 28%", borderRadius: 26 }}
      />
    </div>,
    size,
  );
}
