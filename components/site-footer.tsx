import { Code2, Mail } from "lucide-react";

import { profile } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-border/60 border-t py-10">
      <div className="text-muted-foreground mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-sm sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <Code2 className="h-4 w-4" aria-hidden />
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
