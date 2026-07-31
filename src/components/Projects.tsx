"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { projects, type Project } from "@/lib/data";
import { Reveal } from "./ui/Reveal";
import { SectionLabel, SectionTitle } from "./SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.06]);

  const flipped = i % 2 === 1;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
    >
      {/* Visuel */}
      <Reveal
        y={40}
        className={`lg:col-span-7 ${flipped ? "lg:order-2" : "lg:order-1"}`}
      >
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block"
        >
          <div className="absolute -inset-px rounded-lg bg-gradient-to-br from-accent/25 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-lg border border-line bg-ink-2 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] transition-colors duration-500 group-hover:border-line-2">
            {/* Chrome navigateur */}
            <div className="flex items-center gap-2 border-b border-line bg-ink-3 px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-line-2" />
                <span className="h-2 w-2 rounded-full bg-line-2" />
                <span className="h-2 w-2 rounded-full bg-line-2" />
              </div>
              <div className="mx-auto flex items-center gap-1.5 rounded-full bg-ink px-3 py-1">
                <span className="h-1 w-1 rounded-full bg-accent" />
                <span className="font-mono text-[10px] text-muted">{p.domain}</span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>

            <div className="relative aspect-[16/10] overflow-hidden">
              <motion.div style={{ y, scale }} className="absolute inset-0">
                <Image
                  src={p.image}
                  alt={`Capture du site ${p.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-top"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-ink/20 transition-opacity duration-700 group-hover:opacity-0" />
            </div>
          </div>
        </a>
      </Reveal>

      {/* Texte */}
      <div className={`lg:col-span-5 ${flipped ? "lg:order-1" : "lg:order-2"}`}>
        <Reveal delay={0.1}>
          <div className="flex items-baseline gap-4">
            <span className="outline-text font-display text-[3.4rem] leading-none">
              {p.num}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-label text-muted">
              {p.kind[lang]}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <h3 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.7rem)] font-medium leading-tight tracking-[-0.03em]">
            {p.title}
          </h3>
          <p className="mt-2 font-display text-[1.25rem] italic leading-snug text-accent">
            {p.tagline[lang]}
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <p className="mt-5 text-[14.5px] leading-relaxed text-bone-2 sm:text-[15.5px]">
            {p.description[lang]}
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <div className="mt-7">
            <p className="font-mono text-[10px] uppercase tracking-label text-muted">
              {t.work.key}
            </p>
            <ul className="mt-3 space-y-2">
              {p.highlights.map((h) => (
                <li
                  key={h.en}
                  className="flex gap-3 text-[14px] leading-snug text-bone-2"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rotate-45 bg-accent" />
                  {h[lang]}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.34}>
          <div className="mt-7">
            <p className="font-mono text-[10px] uppercase tracking-label text-muted">
              {t.work.stack}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[10.5px] text-bone-2 transition-colors duration-300 hover:border-accent hover:text-accent"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-8 border-t border-line pt-5">
            <p className="font-mono text-[10px] uppercase tracking-label text-muted">
              {t.work.role}
            </p>
            <p className="mt-2 text-[14px] text-bone-2">{p.role[lang]}</p>
          </div>
        </Reveal>

        <Reveal delay={0.46}>
          <motion.a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 4 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-bone px-6 py-3 font-mono text-[11px] uppercase tracking-label text-ink transition-colors hover:bg-accent"
          >
            {t.work.visit}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </Reveal>
      </div>
    </div>
  );
}

export function Projects() {
  const { t } = useLang();

  return (
    <section id="work" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>{t.work.label}</SectionLabel>
            <div className="mt-6">
              <SectionTitle plain={t.work.title} accent={t.work.titleAccent} />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
            <Reveal delay={0.14}>
              <p className="max-w-[46ch] text-[15px] leading-relaxed text-muted sm:text-[16.5px]">
                {t.work.lead}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 space-y-28 sm:mt-24 sm:space-y-36">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
