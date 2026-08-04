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
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Connect", href: "#connect" },
];

export const hero = {
  eyebrow: "Portfolio v0.1",
  titleLead: "Meet",
  titleAccent: "Norman",
  roles: ["Fullstack Developer", "Software Developer", "App Builder"],
  subline: "4th-year BSIT student · Rizal Technological University",
  hook: "I take product plans and turn them into secure, production-ready web apps — fast, across the stack, and built to ship.",
  primaryCta: { label: "Let's talk", href: "#connect" },
  secondaryCta: { label: "See my work", href: "#projects" },
};

export const about = {
  eyebrow: "About",
  headingLead: "A developer who",
  headingAccent: "ships",
  bio: [
    "I'm Norman, a 4th-year BSIT student and fullstack developer who likes turning product plans into working software — fast. I build secure, scalable web apps across the stack, and I'm quick to adapt to pragmatic tools that get an MVP shipped.",
    "I think in systems: analyze the plan, choose the right stack, ship something real, then make it better. It's how I've shipped commercial sites, hackathon builds, and a live deployed app.",
    "This site is a love letter to the retro pixel era — the 8-bit games, pixel fonts, and chunky 80s-to-2000s interfaces I've always been fond of. The clouds, sprites, and hard shadows all lean into that look, on purpose.",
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
  groups: [
    {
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
  headingLead: "Quest",
  headingAccent: "Log",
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
  eyebrow: "Achievements",
  headingLead: "Quest",
  headingAccent: "Bonus",
  items: [
    "Semi-Finalist, BPI Datawave Hackathon 2025",
    "Top 5, Community Votes — Devkada: Codekada Hackathon 2026",
    "Software Development Team Lead, AWS Learning Club – Alpha",
    "Volunteer Member, Workflow PH",
  ],
};

export const projects = {
  eyebrow: "Projects",
  headingLead: "Field",
  headingAccent: "Notes",
  items: [
    {
      name: "Verifi PH",
      kind: "Hackathon Project",
      role: "Sole Backend Developer",
      stack: ["Cloudflare AI"],
      summary:
        "Designed and managed the server-side architecture, built robust API endpoints, and engineered the core AI service logic integrated with Cloudflare AI.",
      live: false,
    },
    {
      name: "Ambag",
      kind: "Hackathon Project",
      role: "Frontend Developer",
      stack: ["Tailwind CSS", "Framer Motion"],
      summary:
        "Translated complex Figma designs into responsive code, built custom Tailwind themes, and implemented smooth fluid animations using Framer Motion.",
      live: false,
    },
    {
      name: "Zen-Berry",
      kind: "Personal Project",
      role: "Sole Fullstack Developer",
      stack: ["Next.js", "Supabase", "Authentication"],
      summary:
        "Orchestrated an agentic coding workflow with AI assistants to rapidly generate core MVP features, schemas, and docs. Designed the relational database, implemented secure auth, and deployed the live app.",
      live: true,
      url: "https://zen-berry.vercel.app",
    },
  ],
};

export const connect = {
  eyebrow: "Connect",
  headingLead: "Send a",
  headingAccent: "Pigeon",
  intro:
    "Have a role, a project, or just want to talk shop? My inbox is open — I usually reply within a day.",
};

export const footer = {
  education: "BSIT · Rizal Technological University · Class of 2027",
  copyright: `© ${new Date().getFullYear()} Norman Enricko B. Bautista`,
};

export const certifications = [
  "DICT-WD001: Principles of Web Development and Introduction to HTML",
  "DICT-WD002: Designing a Website using HTML and CSS",
  "DICT-WD003: Basic JavaScript for Web Development",
  "freeCodeCamp: Responsive Web Design",
  "freeCodeCamp: JavaScript Data Structures and Algorithms",
  "DataCamp: Introduction to SQL",
  "DataCamp: Intermediate SQL",
  "DataCamp: Docker Containerization and Virtualization",
];
