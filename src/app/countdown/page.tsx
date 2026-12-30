import type { Metadata } from "next";
import { Countdown } from "./Countdown";
import { countdownTarget } from "./event";

export const metadata: Metadata = {
  title: "새해 카운트다운",
  description: "한국 시간 기준 2027년 새해 카운트다운",
  openGraph: {
    title: "2027 새해 카운트다운",
    description: "한국 시간으로 새해까지 남은 시간을 함께 확인하세요.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function CountdownPage() {
  return <Countdown target={countdownTarget} />;
}
