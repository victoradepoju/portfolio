// All of the site's copy lives here. Edit this file to change the portfolio.

export const site = {
  name: "Victor Adepoju",
  email: "victoradepoju30@gmail.com",
  linkedin: "https://www.linkedin.com/in/victor-adepoju",
  medium: "https://medium.com/@victoradepoju30",
  github: "https://github.com/victoradepoju",
  description:
    "Victor Adepoju is a backend engineer in Lagos building payments, KYC/KYB verification and large-scale data migrations.",
};

export type WorkItem = {
  title: string;
  body: string;
  tags: string;
  metric: string;
  metricLabel: string;
  href?: string;
};

export const work: WorkItem[] = [
  {
    title: "Onboarding platform, rearchitected",
    body: "Owned business onboarding and the rails that brought millions of businesses onto the platform. Rebuilt the onboarding platform so a merchant can own more than one business, and redesigned it to be faster and more reliable. Migrated every existing business over CDC and Kafka while the legacy system stayed live for the teams that depended on it.",
    tags: "Kafka · CDC · idempotent migration · retries & checkpoints",
    metric: "10M+",
    metricLabel: "businesses migrated",
  },
  {
    title: "Verification that doesn’t hinge on one provider",
    body: "A KYC/KYB verification pipeline across several external providers, with backups ready when one fails. Adding a provider became configuration instead of a rewrite.",
    tags: "KYC · KYB · failover · provider abstraction",
    metric: "+40%",
    metricLabel: "verification success",
  },
  {
    title: "Business-name suggestions that survive review",
    body: "An LLM-powered engine that proposes alternatives close to the applicant’s original name. Every suggestion is context-aware, then checked against the registration provider before a user ever sees it, so nobody gets rejected twice.",
    tags: "LLM · context injection · validation loop",
    metric: "+20%",
    metricLabel: "registration conversion",
  },
  {
    title: "A card scheme, implemented",
    body: "Led the implementation of a national card scheme: integrating with the card network, meeting ISO and PCI requirements, and adding encryption and decryption to protect transaction data.",
    tags: "card schemes · PCI · encryption",
    metric: "PCI",
    metricLabel: "compliant build",
  },
  {
    title: "Cooperify",
    body: "A platform for cooperatives. I’m leading the engineering.",
    tags: "in progress",
    metric: "Live",
    metricLabel: "visit →",
    href: "https://cooperify.accrux.co/",
  },
  {
    title: "Paying less for the same answer",
    body: "Cached verification results with Redis so repeat business-registry lookups stopped costing money every time.",
    tags: "Redis · caching · cost",
    metric: "~50%",
    metricLabel: "lower lookup cost",
  },
];

export const experience = [
  {
    when: "Jul 2025 – Dec 2026",
    role: "Backend Engineer",
    where: "Moniepoint Microfinance Bank",
    note: "Onboarding rearchitecture, multi-provider verification, LLM name suggestions.",
  },
  {
    when: "Aug 2024 – Jun 2025",
    role: "Backend Engineer",
    where: "Prunny Technologies",
    note: "Card scheme implementation and interbank payment integrations.",
  },
  {
    when: "Jan 2024 – Aug 2024",
    role: "Backend Engineer",
    where: "Consistent Trust Microfinance Bank",
    note: "Card issuing and management integrations, plus a transaction testing framework that cut testing time by over 30%.",
  },
  {
    when: "Feb 2022 – Dec 2023",
    role: "Java Developer",
    where: "A vehicle-services startup",
    note: "Referral payout system and a staff management platform for repair stations.",
  },
  {
    when: "2018 – 2023",
    role: "B.Eng. Electrical/Electronic",
    where: "University of Benin",
    note: "President of the Society of Electrical/Electronics Engineering Students; founding member of the IEEE student body.",
  },
];

export const stack: [string, string][] = [
  ["Languages", "Java, Python, JavaScript, Go, Dart"],
  ["Frameworks", "Spring Boot, Flutter, REST APIs"],
  ["Data & messaging", "Kafka, CDC, Redis, event-driven design"],
  ["Cloud & delivery", "GCP, Docker, Kubernetes, CI/CD, Git"],
  ["Payments & trust", "Card schemes, interbank transfers, PCI, encryption, KYC/KYB"],
  ["AI", "LLM integration, AI-assisted development"],
];
