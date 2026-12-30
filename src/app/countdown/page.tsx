import type { Metadata } from "next";
import { Countdown } from "./Countdown";

export const metadata: Metadata = {
  title: "새해 카운트다운",
  description: "한국 시간 기준 2027년 새해 카운트다운",
};

export default function CountdownPage() {
  return <Countdown target="2027-01-01T00:00:00+09:00" />;
}
