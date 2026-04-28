import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Git",
  "GitHub",
  "MySQL",
  "UI Design",
];

const projects = [
  {
    title: "DineClick System",
    type: "Academic project",
    description:
      "A food ordering concept focused on browsing menu items, organizing orders, and creating a smoother dining experience for customers and staff.",
    stack: ["React", "Next.js", "UI Flow"],
  },
  {
    title: "Marketplace System",
    type: "Academic project",
    description:
      "A student-built marketplace idea with product listings, seller and buyer flows, and a foundation for search, categories, and simple transactions.",
    stack: ["TypeScript", "Database Design", "Web App"],
  },
  {
    title: "Landing Page",
    type: "Personal practice",
    description:
      "A responsive landing page exercise for improving layout, typography, call-to-action design, and mobile-first presentation.",
    stack: ["HTML", "CSS", "Tailwind CSS"],
  },
];

const experiences = [
  {
    title: "Information Technology Student",
    organization: "St. Paul University Philippines",
    description:
      "Building a foundation in programming, systems thinking, database concepts, and web development through coursework and hands-on academic projects.",
  },
  {
    title: "Student Developer",
    organization: "University and personal projects",
    description:
      "Practicing modern frontend development by turning project ideas into responsive interfaces, improving Git workflow, and learning how full-stack applications are planned and deployed.",
  },
  {
    title: "Future Full-Stack Developer",
    organization: "Career goal",
    description:
      "Focused on growing into a developer who can design useful interfaces, connect them to reliable backend services, and ship polished applications that solve real problems.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/90">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a className="font-semibold tracking-normal" href="#top">
            Aniceto Obina Jr
          </a>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <a href="#projects">Projects</a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <a href="#contact">Contact</a>
            </Button>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <section id="top" className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-8 lg:py-20">
          <div className="space-y-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Information Technology Student</Badge>
              <Badge variant="secondary">Future Full-Stack Developer</Badge>
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-normal text-zinc-950 sm:text-5xl dark:text-white">
                Aniceto Obina Jr
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-700 dark:text-zinc-300">
                I am an Information Technology student at St. Paul University Philippines, developing the skills to build complete web applications from clear interfaces to reliable backend foundations.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <a href="mailto:anicetoakaajobina@gmail.com">
                  <Mail aria-hidden="true" />
                  Contact Me
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href="https://github.com/ceto-31" target="_blank" rel="noreferrer">
                  <Code2 aria-hidden="true" />
                  GitHub
                </a>
              </Button>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <Image
                src="/ProfilePink.png"
                alt="Professional headshot of Aniceto Obina Jr"
                fill
                priority
                sizes="(min-width: 768px) 380px, 90vw"
                className="object-cover object-[20%_top]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="size-5 text-sky-600" aria-hidden="true" />
              Based In
            </CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-700 dark:text-zinc-300">
            Philippines
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <GraduationCap className="size-5 text-emerald-600" aria-hidden="true" />
              Education
            </CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-700 dark:text-zinc-300">
            St. Paul University Philippines
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="size-5 text-rose-600" aria-hidden="true" />
              Focus
            </CardTitle>
          </CardHeader>
          <CardContent className="text-zinc-700 dark:text-zinc-300">
            Full-stack web development
          </CardContent>
        </Card>
      </section>

      <section className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-sky-700 dark:text-sky-400">
              Profile
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">Career Summary</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-zinc-700 dark:text-zinc-300">
            <p>
              My goal is to become a full-stack developer who can take an idea from planning to deployment. I am strengthening my fundamentals in programming, frontend development, databases, and version control while building projects that reflect real user needs.
            </p>
            <p>
              I enjoy learning by creating: designing clean screens, organizing features, and improving each project until it feels more useful, responsive, and professional.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-emerald-700 dark:text-emerald-400">
              Competencies
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">Skills</h2>
          </div>
          <Code2 className="hidden size-8 text-zinc-400 sm:block" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-sm">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-normal text-rose-700 dark:text-rose-400">
              Experience
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">Academic and Project-Based Growth</h2>
          </div>
          <div className="grid gap-4">
            {experiences.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BriefcaseBusiness className="size-5 text-zinc-500" aria-hidden="true" />
                    {item.title}
                  </CardTitle>
                  <CardDescription>{item.organization}</CardDescription>
                </CardHeader>
                <CardContent className="leading-7 text-zinc-700 dark:text-zinc-300">
                  {item.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-normal text-sky-700 dark:text-sky-400">
            Education
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-normal">Learning Background</h2>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <BookOpen className="size-5 text-emerald-600" aria-hidden="true" />
              St. Paul University Philippines
            </CardTitle>
            <CardDescription>Information Technology Student</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 leading-7 text-zinc-700 dark:text-zinc-300">
            <p>
              Coursework and practice areas include programming fundamentals, web development, database concepts, interface design, and software project planning.
            </p>
            <p>
              I am currently focused on strengthening my portfolio before pursuing internships, certifications, and collaborative development opportunities.
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="projects" className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-normal text-emerald-700 dark:text-emerald-400">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-normal">Projects</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.title} className="flex h-full flex-col">
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.type}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-5">
                  <p className="leading-7 text-zinc-700 dark:text-zinc-300">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <Badge key={item} variant="accent">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Card className="overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[1fr_0.8fr]">
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-normal text-rose-700 dark:text-rose-400">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-normal">Let&apos;s Connect</h2>
              <p className="mt-4 max-w-2xl leading-7 text-zinc-700 dark:text-zinc-300">
                I am open to learning opportunities, school collaborations, beginner-friendly web projects, and conversations about growing as a developer.
              </p>
            </div>
            <div className="border-t border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8 lg:border-l lg:border-t-0">
              <div className="grid gap-3">
                <Button asChild variant="outline" className="justify-between">
                  <a href="mailto:anicetoakaajobina@gmail.com">
                    <span className="flex items-center gap-2">
                      <Mail aria-hidden="true" />
                      anicetoakaajobina@gmail.com
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="justify-between">
                  <a href="https://github.com/ceto-31" target="_blank" rel="noreferrer">
                    <span className="flex items-center gap-2">
                      <Code2 aria-hidden="true" />
                      github.com/ceto-31
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="justify-between">
                  <a href="https://github.com/ceto-31/my-first-nextjs" target="_blank" rel="noreferrer">
                    <span className="flex items-center gap-2">
                      <Code2 aria-hidden="true" />
                      Source repository
                    </span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>
      <footer className="border-t border-zinc-200 px-4 py-6 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        &copy; 2026 Aniceto Obina Jr. Built with Next.js and Shadcn UI components.
      </footer>
    </main>
  );
}