import type { Metadata } from "next";
import { Instrument_Serif, Schibsted_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";

const display = Instrument_Serif({
  variable: "--f-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Schibsted_Grotesk({
  variable: "--f-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--f-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE = "https://yanlekeumo.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Yan Lekeumo — Ingénieur logiciel fullstack",
    template: "%s · Yan Lekeumo",
  },
  description:
    "Ingénieur logiciel fullstack basé à Douala. Java, Spring Boot, React, Next.js, Flutter, Docker. Quatre plateformes en production : LoveSSI, Inside China, GPI sarl, Sophonie Mix.",
  keywords: [
    "Yan Lekeumo",
    "Lekeumo Kenfack",
    "ingénieur logiciel",
    "développeur fullstack",
    "Spring Boot",
    "React",
    "Next.js",
    "Flutter",
    "Douala",
    "Cameroun",
  ],
  authors: [{ name: "Paul Yan Ruissel Lekeumo Kenfack" }],
  creator: "Paul Yan Ruissel Lekeumo Kenfack",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    url: SITE,
    title: "Yan Lekeumo — Ingénieur logiciel fullstack",
    description:
      "De l'architecture Java au déploiement continu. Quatre plateformes en production, conçues et exploitées de bout en bout.",
    siteName: "Yan Lekeumo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yan Lekeumo — Ingénieur logiciel fullstack",
    description:
      "De l'architecture Java au déploiement continu. Quatre plateformes en production.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="grain min-h-full bg-ink text-bone">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
