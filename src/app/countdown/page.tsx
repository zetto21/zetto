import type { Metadata } from "next";
import { Countdown } from "./Countdown";
import { countdownDescription, countdownTarget, countdownTitle } from "./event";

export const metadata: Metadata = {
  title: countdownTitle,
  description: countdownDescription,
  openGraph: {
    title: countdownTitle,
    description: countdownDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: countdownTitle,
    description: countdownDescription,
  },
};

export default function CountdownPage() {
  return <Countdown target={countdownTarget} />;
}
