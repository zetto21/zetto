import { ImageResponse } from "next/og";
import { digits } from "./asciiDigits";

export const alt = "별이 뜬 밤하늘과 픽셀 캐릭터가 있는 2027 새해 카운트다운";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const year = "2027";

const skyline = [26, 44, 30, 62, 38, 53, 23, 37, 48, 27, 59, 35, 46, 32, 58, 22, 43, 28, 51, 29];
const visitors = ["#efa681", "#8bd1b1", "#b9a3e7"];

export default function CountdownImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", position: "relative", width: "100%", height: "100%",
      justifyContent: "center", alignItems: "center", flexDirection: "column",
      background: "linear-gradient(180deg, #070b19, #101f35 72%, #1c334a)",
      color: "#eff7ff",
    }}>
      {Array.from({ length: 84 }, (_, index) => (
        <div key={index} style={{
          position: "absolute", left: 32 + (index * 173) % 1136,
          top: 24 + (index * 137) % 508, width: index % 9 ? 2 : 4,
          height: index % 9 ? 2 : 4, backgroundColor: index % 7 ? "#506883" : "#8bd1b1",
        }} />
      ))}
      <div style={{ display: "flex", marginBottom: 34, fontSize: 26, letterSpacing: 7 }}>
        <span style={{ color: "#80ffcb", marginRight: 15 }}>&gt;</span> SEE YOU AT MIDNIGHT
      </div>
      <div style={{ display: "flex", gap: 25 }}>
        {Array.from(year, (digit, index) => (
          <div key={index} style={{ display: "flex", flexDirection: "column", color: index === 3 ? "#ffdb87" : "#80ffcb" }}>
            {digits[digit].map((row, rowIndex) => (
              <div key={rowIndex} style={{ display: "flex" }}>
                {Array.from(row, (pixel, column) => (
                  <div key={column} style={{
                    display: "flex", justifyContent: "center", alignItems: "center",
                    width: 16, height: 19, fontFamily: "monospace", fontWeight: 700, fontSize: 23,
                  }}>{pixel === "#" ? "#" : null}</div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", marginTop: 28, marginBottom: 48, fontSize: 24, color: "#bdccde" }}>
        2027-01-01 00:00 KST
      </div>
      {skyline.map((height, index) => (
        <div key={index} style={{
          display: "flex", position: "absolute", width: 56, height, left: index * 60,
          bottom: 0, background: "#101a2a", padding: 8, gap: 8,
        }}>
          {[0, 1, 2].map(window => (
            <div key={window} style={{
              width: 4, height: 6, background: (index + window) % 5 ? "#37516b" : "#ffdb87",
            }} />
          ))}
        </div>
      ))}
      {visitors.map((color, index) => (
        <div key={color} style={{
          display: "flex", position: "absolute", width: 38, height: 25,
          left: 492 + index * 88, bottom: 73, backgroundColor: color,
        }}>
          <div style={{ position: "absolute", left: 9, top: 8, width: 4, height: 5, background: "#252138" }} />
          <div style={{ position: "absolute", right: 9, top: 8, width: 4, height: 5, background: "#252138" }} />
          <div style={{ position: "absolute", left: 6, bottom: -5, width: 6, height: 5, backgroundColor: color }} />
          <div style={{ position: "absolute", right: 6, bottom: -5, width: 6, height: 5, backgroundColor: color }} />
        </div>
      ))}
    </div>,
    size,
  );
}
