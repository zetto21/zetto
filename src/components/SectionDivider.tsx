import type { ReactNode } from "react";

export function SectionDivider({ koreanLabel }: {
  icon: ReactNode;
  label: string;
  koreanLabel: string;
}) {
  return <h2 className="mb-5 text-2xl font-semibold tracking-tight">{koreanLabel}</h2>;
}
