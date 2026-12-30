import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { socialImage } from "@/lib/social-image";
import { Countdown } from "./Countdown";
import { countdownDescription, countdownTarget, countdownTitle } from "./event";

export async function generateMetadata(): Promise<Metadata> {
  const image = await socialImage(
    "/images/countdown-og.png",
    "별이 뜬 밤하늘과 픽셀 캐릭터가 있는 2027 새해 카운트다운",
    "image/png",
  );
  return {
    title: countdownTitle,
    description: countdownDescription,
    openGraph: {
      title: countdownTitle,
      description: countdownDescription,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: countdownTitle,
      description: countdownDescription,
      images: [image],
    },
  };
}

async function RequestMetadata() {
  await connection();
  return null;
}

export default function CountdownPage() {
  return (
    <>
      <Countdown target={countdownTarget} />
      <Suspense fallback={null}><RequestMetadata /></Suspense>
    </>
  );
}
