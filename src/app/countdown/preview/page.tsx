import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Countdown } from "../Countdown";

const scenes = [
  { name: "아침", hour: "08" },
  { name: "낮", hour: "13" },
  { name: "저녁", hour: "18" },
  { name: "밤", hour: "22" },
];

export default function PreviewPage({ searchParams }: PageProps<"/countdown/preview">) {
  if (process.env.NODE_ENV !== "development") notFound();

  return <Suspense><Preview searchParams={searchParams} /></Suspense>;
}

async function Preview({ searchParams }: Pick<PageProps<"/countdown/preview">, "searchParams">) {
  const { hour } = await searchParams;
  const scene = scenes.find(scene => scene.hour === hour);

  if (scene) {
    return (
      <Countdown
        target="2027-01-01T00:00:00+09:00"
        previewTime={Date.parse(`2026-12-31T${scene.hour}:00:00+09:00`)}
      />
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-slate-100 sm:p-8">
      <h1 className="mx-auto mb-6 max-w-7xl text-xl font-semibold">카운트다운 배경 미리보기</h1>
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
        {scenes.map(({ name, hour }) => (
          <section key={hour} className="overflow-hidden rounded-lg border border-slate-700">
            <h2 className="bg-slate-900 px-4 py-2 text-sm">
              {name} <span className="text-slate-400">{hour}:00 KST</span>
            </h2>
            <iframe
              className="block h-72 w-full bg-slate-950 sm:h-80"
              src={`?hour=${hour}`}
              title={`${name} 카운트다운 배경`}
            />
          </section>
        ))}
      </div>
    </main>
  );
}
