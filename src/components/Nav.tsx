"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useLang } from "@/lib/i18n";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Nav() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Échappement clavier depuis le menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: "#work", label: t.nav.work },
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#journey", label: t.nav.journey },
  ];

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="group flex items-center gap-2.5 font-mono text-[13px] tracking-label uppercase"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-accent" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="text-bone transition-colors group-hover:text-accent">
              Y. Lekeumo
            </span>
          </a>

          <div className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-underline font-mono text-[12px] uppercase tracking-label text-bone-2 transition-colors hover:text-bone"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-line p-0.5">
              {(["fr", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-label={`Passer en ${l === "fr" ? "français" : "anglais"}`}
                  aria-pressed={lang === l}
                  className={`relative flex h-10 min-w-11 items-center justify-center rounded-full px-3 font-mono text-[11px] uppercase tracking-label transition-colors ${
                    lang === l ? "text-ink" : "text-muted hover:text-bone"
                  }`}
                >
                  {lang === l && (
                    <motion.span
                      layoutId="lang-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  )}
                  <span className="relative">{l}</span>
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden h-10 items-center rounded-full border border-line px-5 font-mono text-[11px] uppercase tracking-label text-bone transition-all hover:border-accent hover:bg-accent hover:text-ink sm:flex"
            >
              {t.nav.cta}
            </a>

            <button
              onClick={() => setOpen(true)}
              aria-label={t.nav.menu}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[5px] md:hidden"
            >
              <span className="h-px w-5 bg-bone" />
              <span className="h-px w-5 bg-bone" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            id="menu-mobile"
            className="fixed inset-0 z-[70] bg-ink md:hidden"
          >
            <div className="hatch absolute inset-0 opacity-40" />
            <div className="relative flex h-full flex-col">
              <div className="flex h-[68px] items-center justify-between px-5">
                <span className="font-mono text-[13px] uppercase tracking-label">
                  Y. Lekeumo
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label={t.nav.close}
                  autoFocus
                  className="-mr-3 flex h-11 items-center px-3 font-mono text-[11px] uppercase tracking-label text-muted"
                >
                  {t.nav.close}
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-2 px-5">
                {[...links, { href: "#contact", label: t.nav.contact }].map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: EASE }}
                    className="border-b border-line py-5 font-display text-[2.6rem] leading-none"
                  >
                    <span className="mr-4 font-mono text-[11px] align-super text-accent">
                      0{i + 1}
                    </span>
                    {l.label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
