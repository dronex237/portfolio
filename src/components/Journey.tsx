"use client";

import { useLang } from "@/lib/i18n";
import { milestones } from "@/lib/data";
import { Reveal } from "./ui/Reveal";
import { SectionLabel, SectionTitle } from "./SectionLabel";

export function Journey() {
  const { t, lang } = useLang();

  return (
    <section id="journey" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="lg:max-w-[46ch]">
          <SectionLabel>{t.journey.label}</SectionLabel>
          <div className="mt-6">
            <SectionTitle plain={t.journey.title} accent={t.journey.titleAccent} />
          </div>
        </div>

        <div className="mt-16">
          {milestones.map((m, i) => (
            <Reveal key={m.period} delay={i * 0.07}>
              <div className="group grid grid-cols-1 gap-4 border-t border-line py-8 transition-colors duration-500 hover:border-line-2 sm:grid-cols-12 sm:gap-8 sm:py-10">
                <div className="sm:col-span-3">
                  <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-label text-muted transition-colors duration-500 group-hover:text-accent">
                    {m.period}
                    {m.current && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-accent" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                      </span>
                    )}
                  </p>
                  {m.current && (
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-label text-accent">
                      {t.journey.now}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-9 lg:col-span-6">
                  <h3 className="font-display text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight text-bone">
                    {m.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-[14px] text-bone-2">{m.org[lang]}</p>
                  <p className="mt-3 max-w-[58ch] text-[14.5px] leading-relaxed text-muted">
                    {m.detail[lang]}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line" />
        </div>
      </div>
    </section>
  );
}
