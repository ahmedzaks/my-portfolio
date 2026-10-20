/**
 * All portfolio copy lives here.
 * Images live in /public/images (generated from src/assets, web-optimised).
 */

export type Project = {
  title: string
  tags: string[]
  image?: string
  url?: string
  /** Shown as a progress bar on the placeholder when the project has no image yet. */
  progress?: number
}

export type Credential = {
  title: string
  meta: string
  image: string
  links?: { label: string; href: string }[]
}

export type Role = {
  title: string
  org: string
  body: string
  avatar: string
}

const LINKEDIN = "https://www.linkedin.com/in/ahmed-abdirizak-993159391"
const GITHUB = "https://github.com/ahmedzaks"

export const site = {
  name: "Ahmed Abdirizak",
  fullName: "Ahmed Abdirizak Yussuf",
  role: "Cyber Security Specialist",
  email: "ahmedzaksabdirizak4378@gmail.com" as string | undefined,
  phone: "+25479220544" as string | undefined,
  /** Regenerate with `npm run cv` after editing cv/cv.html. */
  cv: {
    pdf: "/docs/ahmed-abdirizak-cv.pdf",
    fileName: "Ahmed-Abdirizak-Yussuf-CV.pdf",
    pages: ["/images/cv/page-1.webp", "/images/cv/page-2.webp"],
  },
  linkedin: LINKEDIN,
  github: GITHUB,
  year: new Date().getFullYear(),

  hero: {
    title: "Building Systems That Stay Secure",
    eyebrow: "Class of 2026",
    tagline: ["Cyber Security", "Specialist"],
    portrait: "/images/hero-portrait.webp" as string | undefined,
  },

  /** Tiles revealed behind the hero as it shrinks. */
  marquee: [
    "/images/dukatrack.webp",
    "/images/kodiloop-dashboard.webp",
    "/images/egalnexus.webp",
    "/images/dukatrack-dashboard.webp",
    "/images/kodiloop.webp",
    "/images/photo-walking.webp",
  ],

  work: {
    title: "Selected Projects",
  },

  projects: [
    {
      title: "DukaTrack ERP",
      tags: ["Business ERP", "Secure Architecture"],
      image: "/images/dukatrack.webp",
      url: "https://dukatrack.com/",
    },
    {
      title: "Kodiloop",
      tags: ["Rent Collection", "Security Audits"],
      image: "/images/kodiloop.webp",
      url: "https://kodiloop.com/",
    },
    {
      title: "Egal Nexus",
      tags: ["Agency Website", "Security Headers"],
      image: "/images/egalnexus.webp",
      url: "https://egalnexus.com/",
    },
    {
      title: "PropNexa",
      tags: ["PropTech", "In Development — 60%"],
      progress: 60,
    },
  ] as Project[],

  whyMe: {
    title: "Why Work With Me?",
    subtitle: "Security built in, not bolted on",
    items: [
      {
        icon: "shield",
        title: "Security by Design",
        body: "Every system I lead ships with hardened security headers, protected data flows and audits aligned with Kenyan data-protection requirements and international standards.",
      },
      {
        icon: "users",
        title: "Proven Leadership",
        body: "From Project Manager at Duka Track to Director at PropNexa, I run teams, protocols and deliverables that land on time without cutting security corners.",
      },
      {
        icon: "network",
        title: "End-to-End Coverage",
        body: "Linux, network security, deployment, DNS and email protection. I secure the whole stack, from the server to the inbox.",
      },
    ],
  },

  services: {
    title: ["Security That Scales", "With Your Business"],
    intro:
      "I'm a cyber security specialist and technology leader who helps businesses build software that is secure from the first line of code: protecting customer data, meeting compliance requirements and staying resilient as the product grows.",
    items: [
      { title: "Application Security", points: ["Security Headers", "Secure Development", "Security Audits", "Data Breach Protection"] },
      { title: "Network Security", points: ["Network Fundamentals", "Cisco Packet Tracer", "Network Hardening", "Linux (Advanced)"] },
      { title: "Digital Forensics", points: ["Autopsy", "Forensic Fundamentals", "Security Tooling", "TryHackMe Labs"] },
      { title: "Infrastructure Security", points: ["Secure Deployment", "DNS Management", "Email Protection", "Linux Servers"] },
      { title: "Project Leadership", points: ["Team Management", "Work Protocols", "Compliance Alignment", "AI for Reporting"] },
    ],
  },

  credentials: {
    title: ["Education &", "Certifications"],
    items: [
      {
        title: "BSc. Applied Computer Technology",
        meta: "2023 — 2026 · USIU-Africa · First Class Honours",
        image: "/images/cert-degree.webp",
        links: [
          { label: "View diploma", href: "/docs/bsc-applied-computer-technology-usiu.pdf" },
          { label: "Verify (CeDiD 26TS-W1JZ-AJFW)", href: "https://cediploma.usiu.ac.ke/validation/" },
        ],
      },
      {
        title: "Artificial Intelligence Fundamentals",
        meta: "Jul 2025 · IBM SkillsBuild",
        image: "/images/cert-ibm-ai.webp",
        links: [
          { label: "View certificate", href: "/docs/ibm-ai-fundamentals.pdf" },
          { label: "Verify on Credly", href: "https://www.credly.com/badges/1a35a0bc-2b25-4096-ad8a-068d04f5d129" },
        ],
      },
      {
        title: "Cyber Security Certification",
        meta: "Oct 2026 — In progress · TryHackMe",
        image: "/images/photo-standing.webp",
      },
      {
        title: "KCSE — Mean Grade B",
        meta: "2018 — 2022 · Pioneer Group of Schools, Murang'a",
        image: "/images/photo-walking.webp",
      },
    ] as Credential[],
  },

  clients: {
    title: "The Teams, Platforms and Tools Behind How I Secure Systems.",
    items: [
      "DukaTrack", "Kodiloop", "PropNexa", "Egal Nexus", "Duka Stores",
      "USIU-Africa", "IBM SkillsBuild", "TryHackMe", "Linux", "Autopsy",
    ] as string[],
  },

  experience: {
    title: "Experience, One Chapter at a Time",
    items: [
      {
        title: "Director",
        org: "PropNexa Software Ltd · May 2026 — Present",
        body: "Leading the team and tailoring solutions for property owners across apartments, malls, office suites and land: integrity in rental management, automated rent payments, secure handling of rent, deposits and goodwill fees, and AI-driven reporting. 60% to launch at propnexa.app.",
        avatar: "/images/avatars/director.webp",
      },
      {
        title: "Project Manager",
        org: "Duka Track Software Ltd · Apr 2025 — Mar 2026",
        body: "Managed teams, work protocols, deliverables and work ethics. Delivered DukaTrack ERP and led development, testing and maintenance of Kodiloop with continuous security audits, and steered the early build of Duka Stores, a secure Shopify-style store builder.",
        avatar: "/images/avatars/manager.webp",
      },
      {
        title: "Security Engineering",
        org: "Duka Track Software Ltd · Company-wide",
        body: "Enforced security headers across almost every website the company shipped, including Egal Nexus, and kept builds aligned with security compliance requirements in Kenya and beyond.",
        avatar: "/images/avatars/infrastructure.webp",
      },
      {
        title: "Cyber Security Training",
        org: "TryHackMe · Oct 2026 — Present",
        body: "Hands-on virtual certification covering security fundamentals and tooling: Cisco Packet Tracer, Autopsy and Linux, now going deeper into network security.",
        avatar: "/images/avatars/security.webp",
      },
      {
        title: "BSc. Applied Computer Technology",
        org: "USIU-Africa · 2023 — 2026",
        body: "Graduated with First Class Honours, earning IBM's AI Fundamentals certification along the way in July 2025.",
        avatar: "/images/avatars/graduate.webp",
      },
    ] as Role[],
  },

  faq: [
    {
      q: "Who is Ahmed Abdirizak?",
      a: "I'm a cyber security specialist and technology leader, a 2026 First Class Honours graduate in Applied Computer Technology from USIU-Africa. I make sure the systems my teams build are secure, protected against data breaches and aligned with security compliance requirements in Kenya and beyond.",
    },
    {
      q: "What does security by design look like in your projects?",
      a: "Security is part of the plan from day one: hardened security headers, protected data flows, regular security audits, and secure deployment, DNS and email configuration, so products like DukaTrack ERP and Kodiloop launch secure rather than getting patched later.",
    },
    {
      q: "Which tools and platforms do you work with?",
      a: "I'm highly proficient in Linux and work hands-on with Cisco Packet Tracer for network design and Autopsy for digital forensics. I'm currently deepening my network security skills through a TryHackMe certification.",
    },
    {
      q: "What are you working on right now?",
      a: "As Director at PropNexa Software, I'm leading a property-management platform that automates rent collection and secures every transaction. It's 60% complete and will launch at propnexa.app.",
    },
    {
      q: "How can we work together?",
      a: "Whether you need a security review, a leader for a software project, or a partner to build a secure product, reach out on LinkedIn and let's talk.",
    },
  ],

  footer: {
    cta: "Ready to Build Something Secure?",
    socials: [
      { label: "LinkedIn", icon: "linkedin", href: LINKEDIN },
      { label: "GitHub", icon: "github", href: GITHUB },
    ],
  },
} as const

/** Where "Get in Touch" points: email when provided, otherwise LinkedIn. */
export const contactHref = site.email ? `mailto:${site.email}` : site.linkedin
