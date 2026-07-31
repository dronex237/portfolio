"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { Reveal } from "./ui/Reveal";
import { SectionLabel, SectionTitle } from "./SectionLabel";

const stats = [
  { v: "04", k: "projects" as const },
  { v: "05", k: "years" as const },
  { v: "03", k: "stacks" as const },
  { v: "02", k: "langs" as const },
];

export function About() {
  const { t } = useLang();

  return (
    <section id="about" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Bandeau de chiffres */}
        <div className="mb-24 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.07} className="bg-ink">
              <div className="group h-full bg-ink p-6 transition-colors duration-500 hover:bg-ink-2 sm:p-8">
                <p className="font-display text-[clamp(2.6rem,6vw,4rem)] leading-none text-bone transition-colors duration-500 group-hover:text-accent">
                  {s.v}
                </p>
                <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-label text-muted">
                  {t.stats[s.k]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionLabel>{t.about.label}</SectionLabel>
            <div className="mt-6">
              <SectionTitle plain={t.about.title} accent={t.about.titleAccent} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="font-display text-[clamp(1.35rem,2.6vw,1.85rem)] leading-[1.45] text-bone">
                {t.about.p1}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-6 text-[15px] leading-relaxed text-bone-2 sm:text-[16.5px]">
                {t.about.p2}
              </p>
            </Reveal>
            <Reveal delay={0.26}>
              <p className="mt-5 text-[15px] leading-relaxed text-muted sm:text-[16.5px]">
                {t.about.p3}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Piliers */}
        <div className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
          {t.about.pillars.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.09} className="bg-ink">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group relative h-full overflow-hidden bg-ink p-7 sm:p-9"
              >
                <div className="absolute inset-x-0 top-0 h-px w-0 bg-accent transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full" />
                <span className="font-mono text-[11px] tracking-label text-accent">
                  {p.k}
                </span>
                <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-bone">
                  {p.t}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {p.d}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
