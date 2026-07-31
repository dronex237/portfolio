"use client";

import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-label text-bone-2">
            {t.footer.built}
          </p>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-label text-muted">
            {t.footer.stack}
          </p>
        </div>

        <div className="flex items-center gap-8">
          <p className="font-mono text-[10px] uppercase tracking-label text-muted">
            © {year} · {t.footer.rights}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-label text-muted transition-colors hover:text-accent"
          >
            {t.footer.top}
            <ArrowUpRight className="h-3 w-3 transition-transform duration-500 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
