"use client";

import { useLang } from "@/lib/i18n";
import { skillGroups } from "@/lib/data";
import { Reveal } from "./ui/Reveal";
import { SectionLabel, SectionTitle } from "./SectionLabel";

export function Skills() {
  const { t, lang } = useLang();

  return (
    <section id="skills" className="relative border-t border-line py-24 sm:py-32">
      <div className="hatch pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>{t.skills.label}</SectionLabel>
            <div className="mt-6">
              <SectionTitle plain={t.skills.title} accent={t.skills.titleAccent} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <Reveal delay={0.14}>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted sm:text-[16.5px]">
                {t.skills.lead}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => (
            <Reveal key={g.label.en} delay={(i % 4) * 0.06} className="bg-ink">
              <div className="group h-full bg-ink p-6 transition-colors duration-500 hover:bg-ink-2 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rotate-45 bg-accent transition-transform duration-500 group-hover:rotate-[135deg]" />
                  <h3 className="font-mono text-[10.5px] uppercase tracking-label text-bone">
                    {g.label[lang]}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="text-[15px] leading-none text-muted transition-colors duration-300 hover:text-accent"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
