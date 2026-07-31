"use client";

import { Reveal } from "./ui/Reveal";

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-label text-accent">
        <span className="h-px w-8 bg-accent/50" />
        {children}
      </p>
    </Reveal>
  );
}

export function SectionTitle({
  plain,
  accent,
  className = "",
}: {
  plain: string;
  accent: string;
  className?: string;
}) {
  return (
    <Reveal delay={0.08}>
      <h2
        className={`text-balance font-sans text-[clamp(2rem,5.2vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.03em] ${className}`}
      >
        {plain}{" "}
        <span className="font-display italic text-accent">{accent}</span>
      </h2>
    </Reveal>
  );
}
