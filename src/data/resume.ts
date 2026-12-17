// The text of public/resume.pdf. When the PDF changes, change this too. The skills are a paragraph
// in SkillsStory.tsx.

/** Shown in the dither glow on the left while the item is hovered. */
type Glow = {
  /** A picture in public/, such as /work/koun.png. Light parts and the solid parts of a PNG
      become dots, so a logo on a transparent background shows as its shape. */
  image?: string;
  /** The color of the dots, such as var(--color-geebung-300). Without one, a picture is drawn in
      the text color. */
  color?: string;
};

export type ResumeEntry = Glow & {
  title: string;
  /** Company, or what a project is. */
  context?: string;
  dates: string;
  href?: string;
  /** Employment type, place, degree. */
  details?: string;
  points?: Array<string>;
  stack?: Array<string>;
};

export type Job = Glow & {
  role: string;
  company?: string;
  href?: string;
  /** First and last month, as YYYY-MM. */
  from: string;
  to: string;
  /** Employment type, place. */
  details?: string;
  points: Array<string>;
  /** Things made there. */
  links?: Array<{ label: string; href: string }>;
  /** Not shown on the page for now. */
  skills?: Array<string>;
};

export const profile = {
  name: "Ahmad Mahmoud",
  summary:
    "Full-stack developer with 1.5 years of experience, specialized in frontend and AI integrations.",
  email: "contact@ahmadmtr.dev",
};

export const experience: Array<Job> = [
  {
    role: "Full-Stack Developer Intern",
    company: "Advantest Europe",
    image: "/work/advantest.webp",
    color: "crimson",
    href: "https://www.advantest.com",
    from: "2026-10",
    to: "2027-02",
    details: "Mandatory internship, full-time, Böblingen",
    points: [
      "Worked with the Testlab team to replace legacy workflows with new platform features, preferred by the entire team",
      "Built work-management features to replace Jira, plus a sync writer that reports results back to Jira",
      "Redesigned the Test Planning panel and extended the existing MCP server and AI assistant to support it",
      "Designed a reusable theme matching the company brand and integrated it into the internal platform",
    ],
    skills: ["Jira", "CSS", 'Python', 'MCP'],
  },
  {
    role: "Frontend Developer",
    company: "KOUN Technologies",
    image: "/work/koun.webp",
    color: "white",
    href: "https://køun.com/",
    from: "2026-01",
    to: "2026-08",
    details: "Part-time, hybrid",
    points: [
      "Designed and built the first iteration landing page for drone logistics startup, with 3D elements and GSAP animations",
      "Built real-time telemetry apps with flexible widget layouts, internal data portals, and the auth system's frontend",
      "Built a newsletter with Strapi and Resend, publishing to email and website, with subscribe/unsubscribe flows",
      "Mentored a design intern for one month on branding, UI/UX, and Figma",
    ],
    links: [
      { label: "Landing page", href: "https://køun.com/" },
      { label: "Orbit landing page", href: "https://ørb.it" },
    ],
    skills: ["React", "Tailwind", "Astro", "Tanstack", "Blender", "GSAP", "Strapi", "Resend", "Figma"],
  },
 {
    role: "Freelance Frontend Developer",
    image: "/logo-dither.svg",
    color: "var(--color-temerald-300)",
    from: "2025-03",
    to: "2025-08",
    points: [
      "Delivered the frontend for a digital dine-in system in under 3 weeks: real-time ordering, order tracking, and an AI voice assistant",
      "Designed and developed multiple landing pages and a News CMS",
    ],
    skills: ["React", "Tailwind", "GSAP", "Strapi",],
  },
  {
    role: "AI Coding Trainer",
    company: "Outlier AI",
    image: "/work/outlier.webp",
    color: "var(--color-geebung-200)",
    href: "https://outlier.ai",
    from: "2024-10",
    to: "2025-01",
    details: "Contractor, remote",
    points: [
      "Evaluated LLM outputs on coding tasks (Python and others) and gave structured feedback to improve accuracy",
    ],
    skills: ["Python", "Prompt Engineering", "LLM Evaluation", ],
  },
];

export const projects: Array<ResumeEntry> = [
  {
    title: "Authentiq",
    image: "/work/authentiq.webp",
    // A pale frosty blue.
    color: "oklch(0.86 0.07 228)",
    context: "Decentralized professional network",
    dates: "In progress",
    points: [
      "Professional networking on the AT Protocol (the tech behind Bluesky), so users own their profile and data",
      "Custom data schemas and AI semantic search",
    ],
    stack: ["ElysiaJS", "PostgreSQL + pgvector", "Mistral embeddings"],
  },
  {
    title: "SHIFT",
    image: "/work/shift.webp",
    // SHIFT's brand lime, --primary-400 on yallashift.com
    color: "#aeff6c",
    context: "Student staffing marketplace",
    dates: "Jun 2026 - present",
    href: "https://yallashift.com",
    points: [
      "Two-sided platform connecting businesses with students for flexible shifts; alpha launched in December 2026",
      "Built the web and Android apps",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Expo/React Native"],
  },
  {
    title: "Batata",
    image: "/work/batata.webp",
    color: "var(--color-geebung-300)",
    context: "MCP server for shared expense tracking",
    dates: "Apr 2026",
    href: "https://batata.ahmadmtr.dev",
    points: [
      "Built an MCP server with a database to manage shared expenses and receipts; in regular use with friends on trips",
      "Runs in any MCP-compatible chat app (e.g. Claude), no frontend needed",
    ],
    stack: ["TypeScript", "MCP SDK"],
  },
  {
    title: "Temerald",
    context: "Linux theme",
    dates: "Oct 2025",
    href: "https://github.com/Ahmad-Mtr/omarchy-temerald-theme",
    points: ["Designed a minimal emerald theme for the Omarchy Linux distribution", "15+ GitHub stars"],
  },
];

export const education: Array<ResumeEntry> = [
  {
    title: "Hochschule Nordhausen",
    dates: "Mar 2026 - Feb 2027",
    details: "B.Sc. Computer Science (Exchange) · Nordhausen, Germany",
  },
  {
    title: "German Jordanian University",
    dates: "Oct 2022 - Feb 2027",
    details: "B.Sc. Computer Science · Madaba, Jordan",
    points: [
      "Focus: Data Structures, Algorithms, Systems Programming, Databases (SQL)",
      "Grade average: 82%",
    ],
  },
];
