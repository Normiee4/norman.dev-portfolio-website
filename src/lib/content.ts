export const identity = {
  name: "Norman Enricko B. Bautista",
  firstName: "Norman",
  initials: "NB",
  location: "Taytay, Philippines",
  email: "bautistanorman2005@gmail.com",
  linkedin: "https://www.linkedin.com/in/norman-enricko-bautista-1769572a8",
  tiktok: "https://www.tiktok.com/@norman.dev",
  title: "Fullstack Developer",
  education: "BSIT '27",
};

export type SocialIconKind = "envelope" | "linkedin" | "tiktok";

export type Social = {
  label: string;
  href: string;
  icon: SocialIconKind;
};

export const socials: Social[] = [
  {
    label: "Email",
    href: "mailto:bautistanorman2005@gmail.com",
    icon: "envelope",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/norman-enricko-bautista-1769572a8",
    icon: "linkedin",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@norman.dev",
    icon: "tiktok",
  },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Connect", href: "#connect" },
];

export const hero = {
  eyebrow: "Available for work",
  titleLead: "Norman",
  titleAccent: "Bautista",
  roles: ["Fullstack Developer", "Software Engineer", "Product Builder"],
  subline: "4th-year BSIT · Rizal Technological University · Class of 2027",
  hook: "I take product plans and turn them into secure, production-ready web apps — fast, across the stack, and built to ship.",
  primaryCta: { label: "Get in touch", href: "#connect" },
  secondaryCta: { label: "View projects", href: "#projects" },
};

export const about = {
  eyebrow: "About",
  headingLead: "A developer who",
  headingAccent: "ships",
  bio: [
    "I'm Norman, a 4th-year BSIT student and fullstack developer who likes turning product plans into working software — fast. I build secure, scalable web apps across the stack, and I'm quick to adapt to pragmatic tools that get an MVP shipped.",
    "I think in systems: analyze the plan, choose the right stack, ship something real, then make it better. It's how I've shipped commercial sites, hackathon builds, and a live deployed app.",
  ],
  facts: [
    { label: "Location", value: "Taytay, Philippines" },
    { label: "Education", value: "BSIT · Rizal Tech. Univ." },
    { label: "Graduating", value: "July 2027" },
  ],
};

export const skills = {
  eyebrow: "Skills",
  headingLead: "The",
  headingAccent: "Stack",
  groups: [    {
      title: "Frontend",
      items: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Material UI",
        "Tailwind CSS",
        "Next.js",
        "Shadcn",
      ],
    },
    {
      title: "Backend & Database",
      items: ["MySQL", "Supabase", "Express.js", "Laravel", "PHP"],
    },
    {
      title: "Tools",
      items: [
        "Git/GitHub",
        "VS Code",
        "Docker",
        "GitHub Actions",
        "Copilot",
        "Opencode",
        "Vercel",
        "Render",
        "SEO/GEO",
      ],
    },
    {
      title: "Soft Skills",
      items: [
        "Communication",
        "Teamwork",
        "Adaptability",
        "Continuous Learning",
        "Async Collaboration",
      ],
    },
  ],
};

export const experience = {
  eyebrow: "Experience",
  headingLead: "Where I've",
  headingAccent: "worked",
  role: "Junior Developer Intern (Fullstack)",
  company: "FocusLab-Tech Corp.",
  period: "Dec 2025 – Jun 2026",
  stack: ["React", "Angular", "Laravel", "PHP", "MySQL", "Docker", "GitHub Actions"],
  highlights: [
    {
      tag: "QA & Optimization",
      text: "Debugged and maintained the flagship SaaS application, Enviabl, drastically reducing regression issues to accelerate production release cycles and maximize client-side uptime.",
    },
    {
      tag: "Web Development",
      text: "Developed and deployed 3 high-performance commercial landing websites for the company, its flagship product, and agency branch — improving digital footprint and product visibility.",
    },
    {
      tag: "System Migration",
      text: "Spearheaded development of the multi-tenant Roles and Permissions module during \"Project Zeus,\" migrating core enterprise architecture from Angular to React.",
    },
  ],
};

export const achievements = {
  eyebrow: "Recognition",
  headingLead: "Proof of",
  headingAccent: "work",
  items: [
    "Semi-Finalist, BPI Datawave Hackathon 2025",
    "Top 5, Community Votes — Devkada: Codekada Hackathon 2026",
    "Software Development Team Lead, AWS Learning Club – Alpha",
    "Volunteer Member, Workflow PH",
  ],
};

export const certifications = {
  title: "Certifications",
  items: [
    "DICT-WD001: Principles of Web Development and Introduction to HTML",
    "DICT-WD002: Designing a Website using HTML and CSS",
    "DICT-WD003: Basic JavaScript for Web Development",
    "freeCodeCamp: Responsive Web Design",
    "freeCodeCamp: JavaScript Data Structures and Algorithms",
    "DataCamp: Introduction to SQL",
    "DataCamp: Intermediate SQL",
    "DataCamp: Docker Containerization and Virtualization",
  ],
};

export type Project = {
  name: string;
  kind: string;
  role: string;
  stack: string[];
  problem: string;
  purpose: string;
  highlights: string[];
  summary: string;
  live: boolean;
  url?: string;
};

export const projects = {
  eyebrow: "Projects",
  headingLead: "Selected",
  headingAccent: "Work",
  items: [
    {
      name: "Enviabl",
      kind: "Commercial Website - Work Output",
      role: "Web Developer",
      stack: ["Next.js", "ShadCN", "Tailwind CSS", "SEO"],
      problem:
        "Enviabl — FocusLab-Tech's flagship SaaS product — needed a commercial web presence that could turn product interest into sales conversations and qualified leads.",
      purpose:
        "A product marketing site that showcases Enviabl's value, supports the sales funnel, and captures leads — designed around the product's brand identity and theme.",
      highlights: [
        "Built to directly support sales and lead-generation for the flagship product",
        "UI designed around Enviabl's official branding, theme, and product identity",
        "Next.js with ShadCN and Tailwind CSS for a fast, consistent interface",
        "SEO implemented to improve organic discoverability and inbound reach",
      ],
      summary:
        "Designed and built the commercial website for Enviabl — from brand-aligned UI to SEO — shipping a production Next.js site that supports sales and lead generation.",
      live: true,
      url: "https://enviabl.com/",
    },
    {
      name: "FocusLab-Tech Corp.",
      kind: "Commercial Website - Work Output",
      role: "Web Developer",
      stack: ["Next.js", "ShadCN", "Tailwind CSS", "SEO"],
      problem:
        "FocusLab-Tech Corp. needed a professional company website that clearly communicated its identity, services, and credibility to prospective clients and hires.",
      purpose:
        "A corporate site that presents FocusLab's brand, offerings, and culture — designed from their official identity system and optimized for search visibility.",
      highlights: [
        "Designed and built around FocusLab's company identity, branding, and theme",
        "Next.js with ShadCN and Tailwind CSS for a clean, maintainable UI",
        "SEO wired in to strengthen the company's digital footprint",
        "Launched as a production site supporting sales and lead-generation efforts",
      ],
      summary:
        "Designed and launched the FocusLab-Tech corporate website — aligning every page with the company's brand identity and shipping a fast, SEO-ready Next.js site.",
      live: true,
      url: "https://focuslabtech.com/",
    },
    {
      name: "Verifi PH",
      kind: "Hackathon Project",
      role: "Sole Backend Developer",
      stack: ["Cloudflare AI"],
      problem:
        "Misinformation spreads rapidly in the Philippines — especially during natural disasters, elections, and health crises. It fuels public panic, misinformed decisions, eroded trust in institutions, and legal risk for anyone who shares it.",
      purpose:
        "A real-time browser and mobile extension that detects, flags, and explains misleading or panic-inducing content — with credibility scores, fact-check sources, and Philippine legal context.",
      highlights: [
        "Real-time detection and flagging of viral or suspicious posts",
        "Credibility scoring (0–100) from source reliability and tone analysis",
        "Fact-check integration with clear verdicts: false, misleading, or partially true",
        "Panic-language detection for emotionally manipulative phrasing",
        "Legal context engine that maps content to Philippine laws (e.g. RA 10175)",
      ],
      summary:
        "Designed and managed the server-side architecture, built robust API endpoints, and engineered the core AI service logic integrated with Cloudflare AI.",
      live: false,
    },
    {
      name: "Ambag",
      kind: "Hackathon Project",
      role: "Frontend Developer",
      stack: ["Tailwind CSS", "Framer Motion"],
      problem:
        "Groups saving toward shared goals operate with zero structure — missed payments, uneven contribution splits, and no one held accountable for the group's progress.",
      purpose:
        "A collaborative finance app that helps groups set, track, and hit shared savings goals — with AI-driven reminders and accountability built in.",
      highlights: [
        "Group and goal management — create or join groups and track shared progress",
        "Agentic reminders triggered by risk conditions like missed payments or deadlines",
        "AI scheduler that reviews active goals and assesses payment risk",
        "What-if simulations with analytics charts to forecast contribution outcomes",
        "AI-driven insights that suggest fairer contribution splits",
      ],
      summary:
        "Translated complex Figma designs into responsive code, built custom Tailwind themes, and implemented smooth fluid animations using Framer Motion.",
      live: false,
    },
    {
      name: "Zen-Berry",
      kind: "Personal Project",
      role: "Sole Fullstack Developer",
      stack: ["Next.js", "Supabase", "Authentication"],
      problem:
        "Most productivity apps force rigid 25-minute timers, task lists spiral into endless overwhelming queues, and burnout is treated as a badge of honor. None of them adapt to how you actually work.",
      purpose:
        "A personal productivity app that adapts to your rhythm — set a timer to any duration, focus on three key tasks, and offload everything else to a brain dump.",
      highlights: [
        "Flexible timer — set any duration from minutes to hours, no rigid 25-minute blocks",
        "Three Most Important Tasks (MITs) to focus on what moves the needle",
        "Brain dump and pins to capture ideas and notes without priority anxiety",
        "AI insights that learn your working patterns and gently guide progress",
        "Analytics that show progress instead of judging it",
      ],
      summary:
        "Orchestrated an agentic coding workflow with AI assistants to rapidly generate core MVP features, schemas, and docs. Designed the relational database, implemented secure auth, and deployed the live app.",
      live: true,
      url: "https://zen-berry.vercel.app",
    },
  ],
};

export const connect = {
  eyebrow: "Connect",
  headingLead: "Get in",
  headingAccent: "touch",
  intro:
    "Have a role, a project, or just want to talk shop? My inbox is open — I usually reply within a day.",
};

export const footer = {
  education: "BSIT · Rizal Technological University · Class of 2027",
  copyright: `© ${new Date().getFullYear()} Norman Enricko B. Bautista`,
};
