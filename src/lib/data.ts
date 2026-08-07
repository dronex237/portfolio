export type L = { fr: string; en: string };

export type Project = {
  slug: string;
  num: string;
  title: string;
  kind: L;
  tagline: L;
  description: L;
  role: L;
  highlights: L[];
  tags: string[];
  url: string;
  domain: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "lovessi",
    num: "01",
    title: "LoveSSI",
    kind: { fr: "Projet de fin d'études · Produit en ligne", en: "Capstone project · Live product" },
    tagline: {
      fr: "La plateforme qui relie familles, entreprises et auxiliaires de vie",
      en: "The platform connecting families, companies and care workers",
    },
    description: {
      fr: "Une marketplace complète de services à la personne au Cameroun. Les familles trouvent un auxiliaire qualifié près de chez elles, les professionnels gèrent leurs missions depuis leur téléphone, et l'administration pilote l'ensemble depuis un back-office dédié. Trois applications, une seule architecture.",
      en: "A full home-care services marketplace in Cameroon. Families find qualified caregivers nearby, professionals manage assignments from their phone, and admins run everything from a dedicated back-office. Three applications, one architecture.",
    },
    role: {
      fr: "Architecture, backend, web, mobile et déploiement",
      en: "Architecture, backend, web, mobile and deployment",
    },
    highlights: [
      { fr: "Recherche géolocalisée et mise en relation", en: "Geolocated search and matching" },
      { fr: "Suivi de présence horodaté avec photo", en: "Timestamped check-in with photo proof" },
      { fr: "Portefeuille, retraits et paiement mobile money", en: "Wallet, withdrawals and mobile money payments" },
      { fr: "Rapports d'intervention et alertes SOS", en: "Field reports and SOS alerts" },
      { fr: "Multi-tenant, rôles et cloisonnement des données", en: "Multi-tenant, RBAC and strict data isolation" },
    ],
    tags: ["Spring Boot", "PostgreSQL", "React", "Flutter", "MinIO", "Docker", "JWT", "Mobile Money"],
    url: "https://lovessi.cloud/home",
    domain: "lovessi.cloud",
    image: "/projects/lovessi.png",
  },
  {
    slug: "insidechina",
    num: "02",
    title: "Inside China",
    kind: { fr: "Produit personnel · Bilingue", en: "Personal product · Bilingual" },
    tagline: {
      fr: "Étudier, vivre et faire du business en Chine",
      en: "Study, live and do business in China",
    },
    description: {
      fr: "Une plateforme éditoriale bilingue qui documente tout un parcours réel : dossier de visa X1, bourses d'études, business et sourcing, apprentissage du mandarin. Guides gratuits, parcours structurés et réservation de consultation, en français comme en anglais.",
      en: "A bilingual editorial platform documenting a real journey end to end: X1 visa application, scholarships, business and sourcing, learning Mandarin. Free guides, structured paths and consultation booking, in French and English.",
    },
    role: { fr: "Conception produit, design et développement", en: "Product design and development" },
    highlights: [
      { fr: "Internationalisation FR / EN par routes", en: "Route-based FR / EN internationalisation" },
      { fr: "Direction artistique éditoriale sur mesure", en: "Bespoke editorial art direction" },
      { fr: "Guides, parcours et prise de rendez-vous", en: "Guides, learning paths and booking" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "i18n", "Vercel"],
    url: "https://insidechina.vercel.app/fr",
    domain: "insidechina.vercel.app",
    image: "/projects/insidechina.png",
  },
  {
    slug: "gpi",
    num: "03",
    title: "GPI sarl",
    kind: { fr: "Projet client · Douala", en: "Client project · Douala" },
    tagline: {
      fr: "Le catalogue industriel d'un fournisseur camerounais",
      en: "The industrial catalogue of a Cameroonian supplier",
    },
    description: {
      fr: "Vitrine et catalogue en ligne pour un fournisseur de matériel industriel : soudure, outillage, plomberie, électricité et EPI. Recherche par rayon, panier de devis, demande chiffrée sous 48 h et contact WhatsApp direct — pensé pour convertir un visiteur en demande commerciale.",
      en: "Storefront and online catalogue for an industrial equipment supplier: welding, tooling, plumbing, electrical and PPE. Category search, quote basket, priced response within 48 h and direct WhatsApp contact — built to turn visitors into sales leads.",
    },
    role: { fr: "Design et développement du site", en: "Site design and development" },
    highlights: [
      { fr: "Plus de 178 références catalogue", en: "178+ catalogue references" },
      { fr: "Panier de devis et demande sous 48 h", en: "Quote basket with 48 h response" },
      { fr: "Recherche, filtres et référencement", en: "Search, filters and SEO" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    url: "https://www.gpisarl.com/",
    domain: "gpisarl.com",
    image: "/projects/gpi.png",
  },
  {
    slug: "sophonie",
    num: "04",
    title: "Sophonie Mix",
    kind: { fr: "Projet client · E-commerce", en: "Client project · E-commerce" },
    tagline: {
      fr: "L'élégance à moindre coût, en boutique en ligne",
      en: "Affordable elegance, as an online store",
    },
    description: {
      fr: "Boutique en ligne de vêtements, accessoires et pagnes. Catalogue, fiches produits, panier, comptes clients et promotions, servis par une direction artistique volontairement haut de gamme : serif éditoriale, palette crème et photographie plein cadre.",
      en: "Online store for clothing, accessories and wax fabrics. Catalogue, product pages, cart, customer accounts and promotions, wrapped in a deliberately premium art direction: editorial serif, cream palette and full-bleed photography.",
    },
    role: { fr: "Design et développement du site", en: "Site design and development" },
    highlights: [
      { fr: "Catalogue, panier et comptes clients", en: "Catalogue, cart and customer accounts" },
      { fr: "Interface bilingue FR / EN", en: "Bilingual FR / EN interface" },
      { fr: "Direction artistique premium", en: "Premium art direction" },
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce"],
    url: "https://www.sophonie.net/",
    domain: "sophonie.net",
    image: "/projects/sophonie.png",
  },
];

export type SkillGroup = { label: L; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    label: { fr: "Langages", en: "Languages" },
    items: ["Java", "TypeScript", "JavaScript", "Python", "Dart", "Bash"],
  },
  {
    label: { fr: "Backend & données", en: "Backend & data" },
    items: ["Spring Boot", "API REST", "JWT", "PostgreSQL", "MySQL", "Firebase"],
  },
  {
    label: { fr: "Front-end", en: "Front-end" },
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    label: { fr: "Mobile", en: "Mobile" },
    items: ["Flutter", "Android Studio"],
  },
  {
    label: { fr: "DevOps & CI/CD", en: "DevOps & CI/CD" },
    items: ["Docker", "Kubernetes", "GitLab CI/CD", "Ansible", "SonarQube", "Git", "GitHub"],
  },
  {
    label: { fr: "Observabilité", en: "Observability" },
    items: ["Grafana", "Prometheus", "Loki", "OpenTelemetry"],
  },
  {
    label: { fr: "Systèmes", en: "Systems" },
    items: ["Ubuntu", "Debian", "Windows Server 2019"],
  },
  {
    label: { fr: "Design", en: "Design" },
    items: ["Figma", "Adobe XD"],
  },
];

export const marqueeTech = [
  "Java",
  "Spring Boot",
  "React",
  "Next.js",
  "TypeScript",
  "Flutter",
  "PostgreSQL",
  "Docker",
  "Kubernetes",
  "GitLab CI/CD",
  "Grafana",
  "Prometheus",
  "Tailwind CSS",
  "Ansible",
  "SonarQube",
  "Python",
];

export type Milestone = {
  period: string;
  title: L;
  org: L;
  detail: L;
  current?: boolean;
};

export const milestones: Milestone[] = [
  {
    period: "2025 — 2026",
    title: { fr: "Ingénierie produit & freelance", en: "Product engineering & freelance" },
    org: { fr: "Douala, Cameroun", en: "Douala, Cameroon" },
    detail: {
      fr: "Conception, développement et exploitation de quatre plateformes en production : LoveSSI, Inside China, GPI sarl et Sophonie Mix.",
      en: "Design, development and operation of four live platforms: LoveSSI, Inside China, GPI sarl and Sophonie Mix.",
    },
    current: true,
  },
  {
    period: "2024 — 2025",
    title: {
      fr: "Formation professionnelle fullstack Java, web & mobile",
      en: "Professional fullstack Java, web & mobile training",
    },
    org: { fr: "Getsmaster", en: "Getsmaster" },
    detail: {
      fr: "Un an de spécialisation intensive : Spring Boot, React, Flutter, conteneurisation et chaînes d'intégration continue.",
      en: "A year of intensive specialisation: Spring Boot, React, Flutter, containerisation and continuous integration pipelines.",
    },
  },
  {
    period: "2021 — 2025",
    title: { fr: "Cycle d'ingénieur en génie logiciel", en: "Software engineering degree" },
    org: {
      fr: "ESIAC — Institut Supérieur d'Ingénierie et de Management pour l'Afrique Centrale",
      en: "ESIAC — Higher Institution of Engineering and Management for Central Africa",
    },
    detail: {
      fr: "Cinq années d'ingénierie logicielle, conclues par un projet de fin d'études mené jusqu'à la mise en production.",
      en: "Five years of software engineering, concluded by a capstone project taken all the way to production.",
    },
  },
  {
    period: "2020 — 2021",
    title: { fr: "Baccalauréat série C", en: "Baccalaureate, Series C" },
    org: { fr: "Lycée de Makepe, Douala", en: "Government High School of Makepe, Douala" },
    detail: {
      fr: "Série scientifique — mathématiques et sciences physiques.",
      en: "Science stream — mathematics and physical sciences.",
    },
  },
];

export const contact = {
  email: "yannlekeumo5@gmail.com",
  phone: "+237 656 393 791",
  phoneRaw: "+237656393791",
  whatsapp: "https://wa.me/237656393791",
  linkedin: "https://www.linkedin.com/in/yan-lekeumo-4a032930a",
  github: "https://github.com/dronex237",
  location: { fr: "Douala, Cameroun", en: "Douala, Cameroon" } as L,
  cv: {
    fr: "/CV-Lekeumo-Kenfack-Paul-Yan-FR.pdf",
    en: "/CV-Lekeumo-Kenfack-Paul-Yan-EN.pdf",
  } as L,
};
