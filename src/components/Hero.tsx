"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contact, marqueeTech } from "@/lib/data";
import { RevealWords } from "./ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const { t, lang } = useLang();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(560px circle at ${glowX} ${glowY}, rgba(214,242,75,0.10), transparent 70%)`;
  const tiltX = useTransform(sy, [0, 1], [6, -6]);
  const tiltY = useTransform(sx, [0, 1], [-8, 8]);

  return (
    <section
      id="top"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[68px]"
    >
      {/* Fond : trame + halo réactif */}
      <div className="hatch pointer-events-none absolute inset-0 opacity-[0.55]" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: glow }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 h-[560px] w-[560px] rounded-full blur-[130px]"
        style={{ background: "rgba(214,242,75,0.06)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-14 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-8">
        {/* Colonne texte */}
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mb-7 flex items-center gap-3 font-mono text-[11px] uppercase tracking-label text-muted sm:text-[12px]"
          >
            <span className="h-px w-8 bg-accent" />
            {t.hero.eyebrow}
          </motion.p>

          <h1 className="font-sans text-[clamp(2.5rem,7.4vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.03em] text-balance">
            <span className="block">
              <RevealWords text={t.hero.title1} delay={0.15} />
            </span>
            <span className="block text-accent">
              <span className="font-display italic tracking-[-0.01em]">
                <RevealWords text={t.hero.titleAccent} delay={0.3} />
              </span>
            </span>
            <span className="block">
              <RevealWords text={t.hero.title2} delay={0.45} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
            className="mt-8 max-w-[54ch] text-[15px] leading-relaxed text-bone-2 sm:text-[17px]"
          >
            {t.hero.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-[12px] uppercase tracking-label text-ink transition-all hover:bg-bone"
            >
              {t.hero.ctaWork}
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
            <a
              href={contact.cv[lang]}
              download
              className="group inline-flex items-center gap-2.5 rounded-full border border-line px-6 py-3.5 font-mono text-[12px] uppercase tracking-label text-bone transition-all hover:border-bone-2"
            >
              {t.hero.ctaCv}
              <Download className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.15 }}
            className="mt-9 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-label text-muted"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            {t.hero.status}
          </motion.div>
        </div>

        {/* Carte portrait */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -1.3 }}
          transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1200 }}
          className="mx-auto w-full max-w-[330px] lg:col-span-5 lg:mx-0 lg:ml-auto lg:max-w-[370px]"
        >
          <div className="group relative transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-[2deg]">
            {/* Cadre décalé */}
            <div className="absolute -inset-2 rounded-[4px] border border-line-2" />
            <div className="absolute -right-3 -top-3 h-16 w-16 border-r border-t border-accent/60" />
            <div className="absolute -bottom-3 -left-3 h-16 w-16 border-b border-l border-accent/60" />

            <div className="relative overflow-hidden rounded-[3px] border border-line-2 bg-ink-2 p-3 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.75)]">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-label text-muted">
                <span>N° 001</span>
                <span>Douala · CM</span>
              </div>

              <div className="relative aspect-square overflow-hidden bg-ink-3">
                {/* Halo discret derriere le visage, pour detacher le sujet */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(58% 44% at 50% 30%, rgba(214,242,75,0.09), transparent 72%)",
                  }}
                />
                <Image
                  src="/yan-cutout.png"
                  alt="Paul Yan Ruissel Lekeumo Kenfack"
                  fill
                  priority
                  sizes="(max-width: 1024px) 330px, 370px"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                {/* Le buste se fond dans la carte plutot que d'etre coupe net */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-3 via-ink-3/60 to-transparent"
                />
              </div>

              <div className="mt-3 border-t border-line pt-3">
                <p className="font-display text-[1.35rem] leading-none text-bone">
                  Paul Yan Ruissel
                </p>
                <p className="font-display text-[1.35rem] leading-tight text-bone-2/70">
                  Lekeumo Kenfack
                </p>

                <dl className="mt-3 space-y-1.5 font-mono text-[10px] uppercase leading-none tracking-label text-bone-2">
                  {[
                    ["Rôle", t.hero.badgeRole],
                    ["Base", t.hero.badgeLoc],
                    ["Langues", t.hero.badgeLang],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[auto_1fr] items-baseline gap-x-3">
                      <dt className="shrink-0 text-muted">{k}</dt>
                      <dd className="text-right">{v}</dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 pt-1.5">
                    <dt className="shrink-0 text-muted">Statut</dt>
                    <dd className="justify-self-end rounded-full bg-accent px-2 py-[3px] text-ink">
                      {t.hero.badgeStatus}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bandeau défilant */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        aria-hidden
        className="marquee relative flex items-center gap-6 border-y border-line bg-ink-2/60 py-4 backdrop-blur-sm"
      >
        <div className="marquee-track flex shrink-0 items-center gap-6" style={{ ["--dur" as string]: "46s" }}>
          {[...marqueeTech, ...marqueeTech].map((tech, i) => (
            <span key={i} className="flex shrink-0 items-center gap-6">
              <span className="font-mono text-[11px] uppercase tracking-label text-bone-2/70">
                {tech}
              </span>
              <span className="h-1 w-1 rotate-45 bg-accent/50" />
            </span>
          ))}
        </div>
      </motion.div>

    </section>
  );
}
