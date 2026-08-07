"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { contact } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./SectionLabel";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Contact() {
  const { t, lang } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* presse-papiers indisponible */
    }
  };

  const links = [
    { icon: LinkedinIcon, label: t.contact.linkedin, value: "in/yan-lekeumo", href: contact.linkedin },
    { icon: GithubIcon, label: t.contact.github, value: "@dronex237", href: contact.github },
    { icon: Phone, label: t.contact.whatsapp, value: contact.phone, href: contact.whatsapp },
    { icon: Download, label: t.contact.cv, value: t.contact.cvSub, href: contact.cv[lang], download: true },
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: "rgba(214,242,75,0.07)" }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <SectionLabel>{t.contact.label}</SectionLabel>

        <Reveal delay={0.08}>
          <h2 className="mt-6 max-w-[16ch] text-balance font-sans text-[clamp(2.4rem,7vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.035em]">
            {t.contact.title}{" "}
            <span className="font-display italic text-accent">
              {t.contact.titleAccent}
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-7 max-w-[52ch] text-[15px] leading-relaxed text-bone-2 sm:text-[17px]">
            {t.contact.lead}
          </p>
        </Reveal>

        {/* Adresse e-mail */}
        <Reveal delay={0.24}>
          <div className="mt-14 border-t border-line pt-8">
            <p className="font-mono text-[10px] uppercase tracking-label text-muted">
              {t.contact.emailLabel}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center gap-3 font-display text-[clamp(1.5rem,4.4vw,3.1rem)] leading-none text-bone transition-colors hover:text-accent"
              >
                <Mail className="h-[0.7em] w-[0.7em] shrink-0 text-accent opacity-60" />
                <span className="link-underline break-all">{contact.email}</span>
              </a>

              <button
                onClick={copy}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-line px-5 font-mono text-[10px] uppercase tracking-label text-muted transition-all hover:border-accent hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" />
                    {t.contact.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    {t.contact.copy}
                  </>
                )}
              </button>
            </div>
          </div>
        </Reveal>

        {/* Liens */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {links.map((l, i) => (
            <Reveal key={l.label} delay={i * 0.06} className="bg-ink">
              <motion.a
                href={l.href}
                target={l.download ? undefined : "_blank"}
                rel="noopener noreferrer"
                download={l.download}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="group flex h-full flex-col justify-between gap-8 bg-ink p-6 transition-colors duration-500 hover:bg-ink-2 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <l.icon className="h-4 w-4 text-accent" />
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-label text-muted">
                    {l.label}
                  </p>
                  <p className="mt-1.5 truncate text-[15px] text-bone">{l.value}</p>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-label text-muted">
            <span>
              {t.contact.based} {contact.location[lang]}
            </span>
            <a href={`tel:${contact.phoneRaw}`} className="hover:text-accent">
              {t.contact.phone} · {contact.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
