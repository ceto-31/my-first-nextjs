import type { LucideIcon } from "lucide-react";
import { Braces, GitBranch, Layers, Palette, Sparkles, Wrench } from "lucide-react";

export const profile = {
  name: "Aniceto Obina Jr",
  initials: "AO",
  title: "Information Technology Student",
  tagline: "Future full-stack developer based in the Philippines.",
  location: "Philippines",
  school: "St. Paul University Philippines",
  email: "anicetoakaajobina@gmail.com",
  github: "https://github.com/ceto-31",
  githubHandle: "ceto-31",
  repo: "https://github.com/ceto-31/my-first-nextjs",
  resume: "/resume/cv.pdf",
  status: "Open to internships",
} as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export const summary = [
  "My goal is to become a full-stack developer who can take an idea from planning to deployment. I am strengthening my fundamentals in programming, frontend development, databases, and version control while building projects that reflect real user needs.",
  "I enjoy learning by creating: designing clean screens, organizing features, and improving each project until it feels more useful, responsive, and professional.",
];

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Braces,
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    icon: Layers,
    items: ["React", "Next.js", "Tailwind CSS", "Node.js"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git", "GitHub", "VS Code", "MySQL"],
  },
  {
    title: "Design",
    icon: Palette,
    items: ["UI Design", "Responsive Layout", "Figma basics"],
  },
  {
    title: "Currently Learning",
    icon: Sparkles,
    items: ["API Design", "Testing", "Deployment workflows"],
  },
  {
    title: "Workflow",
    icon: GitBranch,
    items: ["Git branching", "Code reviews", "Pair programming"],
  },
];

export type Experience = {
  title: string;
  organization: string;
  period: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    title: "Information Technology Student",
    organization: "St. Paul University Philippines",
    period: "Present",
    description:
      "Building a foundation in programming, systems thinking, database concepts, and web development through coursework and hands-on academic projects.",
  },
  {
    title: "Student Developer",
    organization: "University and personal projects",
    period: "Ongoing",
    description:
      "Practicing modern frontend development by turning project ideas into responsive interfaces, improving Git workflow, and learning how full-stack applications are planned and deployed.",
  },
  {
    title: "Future Full-Stack Developer",
    organization: "Career goal",
    period: "Next",
    description:
      "Focused on growing into a developer who can design useful interfaces, connect them to reliable backend services, and ship polished applications that solve real problems.",
  },
];

export type Project = {
  slug: string;
  title: string;
  type: string;
  role: string;
  problem: string;
  outcome: string;
  stack: string[];
  repo?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "dineclick",
    title: "DineClick System",
    type: "Academic project",
    role: "Frontend & UX",
    problem: "Diners and staff need a faster way to browse menus and organize orders.",
    outcome:
      "A clean ordering flow concept that groups items, tracks selections, and reduces back-and-forth between table and counter.",
    stack: ["React", "Next.js", "UI Flow"],
  },
  {
    slug: "marketplace",
    title: "Marketplace System",
    type: "Academic project",
    role: "Full-stack student",
    problem:
      "A simple marketplace needs product listings plus separate seller and buyer flows without overwhelming users.",
    outcome:
      "A foundation for listings, search, and lightweight transactions with a clear data model that can grow into categories and reviews.",
    stack: ["TypeScript", "Database Design", "Web App"],
  },
  {
    slug: "landing-page",
    title: "Landing Page",
    type: "Personal practice",
    role: "Designer & developer",
    problem: "Practice translating a brand idea into a responsive marketing page.",
    outcome:
      "A mobile-first landing page exercise improving layout, typography, and call-to-action design.",
    stack: ["HTML", "CSS", "Tailwind CSS"],
  },
];

export const education = {
  school: "St. Paul University Philippines",
  program: "Information Technology",
  details: [
    "Coursework includes programming fundamentals, web development, database concepts, interface design, and software project planning.",
    "Currently focused on strengthening the portfolio before pursuing internships, certifications, and collaborative development opportunities.",
  ],
};
