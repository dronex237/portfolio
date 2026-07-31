"use client";

import { MotionConfig } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

export type Lang = "fr" | "en";

export const dict = {
  fr: {
    nav: {
      work: "Projets",
      about: "Profil",
      skills: "Expertise",
      journey: "Parcours",
      contact: "Contact",
      cta: "Me contacter",
      menu: "Menu",
      close: "Fermer",
    },
    hero: {
      eyebrow: "Ingénieur logiciel · Douala, Cameroun",
      title1: "Je conçois des produits",
      titleAccent: "qui tiennent",
      title2: "en production.",
      lead: "Ingénieur logiciel fullstack. De l'architecture Java au déploiement continu, en passant par l'interface que vos utilisateurs voient vraiment — je livre des plateformes complètes, pas des maquettes.",
      ctaWork: "Voir mes projets",
      ctaCv: "Télécharger le CV",
      status: "Disponible pour missions et opportunités",
      badgeRole: "Ingénieur logiciel fullstack",
      badgeLoc: "Douala, Cameroun",
      badgeLang: "Français · Anglais",
      badgeStatus: "Disponible",
      scroll: "Faites défiler",
    },
    stats: {
      projects: "produits en production",
      years: "années d'ingénierie",
      stacks: "domaines : web, mobile, infra",
      langs: "langues de travail",
    },
    about: {
      label: "Profil",
      title: "Du schéma d'architecture",
      titleAccent: "au serveur qui tourne",
      p1: "Je m'appelle Paul Yan Ruissel Lekeumo Kenfack. J'ai bouclé cinq années d'ingénierie logicielle à l'ESIAC, doublées d'une spécialisation fullstack Java, web et mobile.",
      p2: "Ce qui me distingue n'est pas une ligne de plus sur une liste de technologies : c'est d'avoir mené des projets jusqu'au bout. Mon projet de fin d'études n'est pas resté un rapport — il est en ligne, il a des utilisateurs, des paiements, une supervision et des audits de sécurité derrière lui.",
      p3: "Je travaille aussi bien en français qu'en anglais, seul ou en équipe, et j'aime les problèmes où il faut décider : quelle architecture, quel compromis, quel niveau de complexité mérite vraiment d'être payé.",
      pillars: [
        {
          k: "01",
          t: "Backend & architecture",
          d: "API Spring Boot, modèles de données PostgreSQL, authentification, rôles et cloisonnement multi-tenant.",
        },
        {
          k: "02",
          t: "Produit & interface",
          d: "Interfaces React et Next.js, applications Flutter, direction artistique et attention réelle au détail.",
        },
        {
          k: "03",
          t: "Exploitation & fiabilité",
          d: "Docker, CI/CD, déploiement sur serveur, supervision Grafana et Prometheus, qualité de code SonarQube.",
        },
      ],
    },
    work: {
      label: "Projets",
      title: "Quatre plateformes,",
      titleAccent: "toutes en ligne",
      lead: "Pas de démonstration, pas de capture retouchée : chacun de ces sites est accessible publiquement, aujourd'hui.",
      visit: "Visiter le site",
      role: "Mon rôle",
      stack: "Stack",
      key: "Points clés",
    },
    skills: {
      label: "Expertise",
      title: "Ce que je sais",
      titleAccent: "faire tourner",
      lead: "Les outils comptent moins que la capacité à les assembler. Voici ceux que j'utilise au quotidien.",
    },
    journey: {
      label: "Parcours",
      title: "Formation",
      titleAccent: "et pratique",
      now: "En cours",
    },
    contact: {
      label: "Contact",
      title: "Parlons de",
      titleAccent: "votre projet",
      lead: "Une mission, un poste, une plateforme à construire ou à reprendre ? Écrivez-moi — je réponds vite et clairement.",
      emailLabel: "Écrivez-moi",
      copy: "Copier",
      copied: "Copié",
      phone: "Téléphone",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Curriculum vitae",
      cvSub: "PDF · Version complète",
      based: "Basé à",
    },
    footer: {
      built: "Conçu et développé par Yan Lekeumo",
      stack: "Next.js · TypeScript · Tailwind CSS · Motion",
      top: "Haut de page",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      work: "Work",
      about: "Profile",
      skills: "Expertise",
      journey: "Journey",
      contact: "Contact",
      cta: "Get in touch",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      eyebrow: "Software engineer · Douala, Cameroon",
      title1: "I build products",
      titleAccent: "that hold up",
      title2: "in production.",
      lead: "Fullstack software engineer. From Java architecture to continuous deployment, by way of the interface your users actually see — I ship complete platforms, not mockups.",
      ctaWork: "See my work",
      ctaCv: "Download CV",
      status: "Available for contracts and opportunities",
      badgeRole: "Fullstack software engineer",
      badgeLoc: "Douala, Cameroon",
      badgeLang: "French · English",
      badgeStatus: "Available",
      scroll: "Scroll",
    },
    stats: {
      projects: "products in production",
      years: "years of engineering",
      stacks: "domains: web, mobile, infra",
      langs: "working languages",
    },
    about: {
      label: "Profile",
      title: "From the architecture diagram",
      titleAccent: "to the running server",
      p1: "My name is Paul Yan Ruissel Lekeumo Kenfack. I completed five years of software engineering at ESIAC, alongside a fullstack Java, web and mobile specialisation.",
      p2: "What sets me apart isn't one more line on a list of technologies: it's having taken projects all the way. My capstone project didn't stay a report — it is live, with users, payments, monitoring and security audits behind it.",
      p3: "I work in French and English, alone or in a team, and I enjoy the problems that require a decision: which architecture, which trade-off, which level of complexity is genuinely worth paying for.",
      pillars: [
        {
          k: "01",
          t: "Backend & architecture",
          d: "Spring Boot APIs, PostgreSQL data models, authentication, roles and multi-tenant isolation.",
        },
        {
          k: "02",
          t: "Product & interface",
          d: "React and Next.js interfaces, Flutter applications, art direction and genuine attention to detail.",
        },
        {
          k: "03",
          t: "Operations & reliability",
          d: "Docker, CI/CD, server deployment, Grafana and Prometheus monitoring, SonarQube code quality.",
        },
      ],
    },
    work: {
      label: "Work",
      title: "Four platforms,",
      titleAccent: "all of them live",
      lead: "No demos, no retouched screenshots: every one of these sites is publicly reachable, today.",
      visit: "Visit site",
      role: "My role",
      stack: "Stack",
      key: "Highlights",
    },
    skills: {
      label: "Expertise",
      title: "What I know",
      titleAccent: "how to run",
      lead: "Tools matter less than the ability to assemble them. These are the ones I use day to day.",
    },
    journey: {
      label: "Journey",
      title: "Education",
      titleAccent: "and practice",
      now: "Current",
    },
    contact: {
      label: "Contact",
      title: "Let's talk about",
      titleAccent: "your project",
      lead: "A contract, a role, a platform to build or take over? Write to me — I answer fast and clearly.",
      emailLabel: "Write to me",
      copy: "Copy",
      copied: "Copied",
      phone: "Phone",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      cv: "Curriculum vitae",
      cvSub: "PDF · Full version",
      based: "Based in",
    },
    footer: {
      built: "Designed and built by Yan Lekeumo",
      stack: "Next.js · TypeScript · Tailwind CSS · Motion",
      top: "Back to top",
      rights: "All rights reserved.",
    },
  },
} as const;

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (typeof dict)["fr"];
};

const LangContext = createContext<Ctx | null>(null);

/**
 * La langue vit dans un petit store externe plutôt que dans un état React :
 * le rendu serveur part toujours du français, puis `useSyncExternalStore`
 * bascule sur la préférence enregistrée après l'hydratation.
 */
const listeners = new Set<() => void>();
let cached: Lang | null = null;

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): Lang {
  if (cached === null) {
    const saved = window.localStorage.getItem("lang");
    cached = saved === "en" || saved === "fr" ? saved : "fr";
  }
  return cached;
}

function getServerSnapshot(): Lang {
  return "fr";
}

function storeSetLang(l: Lang) {
  cached = l;
  window.localStorage.setItem("lang", l);
  listeners.forEach((fn) => fn());
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => storeSetLang(l), []);

  const toggle = useCallback(
    () => storeSetLang(lang === "fr" ? "en" : "fr"),
    [lang],
  );

  const value = useMemo(
    () => ({ lang, setLang, toggle, t: dict[lang] as (typeof dict)["fr"] }),
    [lang, setLang, toggle],
  );

  return (
    <LangContext.Provider value={value}>
      {/* Framer Motion n'observe pas la règle CSS prefers-reduced-motion :
          MotionConfig la lui applique explicitement. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang doit être utilisé dans <LangProvider>");
  return ctx;
}

/** Sélectionne la variante linguistique d'un champ bilingue. */
export function pick(v: { fr: string; en: string }, lang: Lang) {
  return v[lang];
}
