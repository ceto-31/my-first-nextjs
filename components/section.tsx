import * as React from "react";

import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  id: string;
  eyebrow?: string;
  heading: string;
  description?: string;
  headingId?: string;
};

export function Section({
  id,
  eyebrow,
  heading,
  description,
  headingId,
  className,
  children,
  ...rest
}: SectionProps) {
  const labelId = headingId ?? `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={labelId}
      className={cn("scroll-mt-20 py-16 sm:py-20", className)}
      {...rest}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <header className="mb-10 max-w-2xl">
          {eyebrow && (
            <p className="text-muted-foreground mb-3 text-xs font-medium tracking-[0.18em] uppercase">
              {eyebrow}
            </p>
          )}
          <h2
            id={labelId}
            className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
          >
            {heading}
          </h2>
          {description && <p className="text-muted-foreground mt-3 text-pretty">{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
