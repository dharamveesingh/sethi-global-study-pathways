import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className={cn("eyebrow", light && "eyebrow-light")}>{eyebrow}</p>
      <h2 className={cn("mt-4 text-3xl leading-[1.12] sm:text-4xl lg:text-[2.75rem]", light ? "text-primary-foreground" : "text-primary")}>
        {title}
      </h2>
      {children ? (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-primary-foreground/75" : "text-muted-foreground")}>
          {children}
        </p>
      ) : null}
    </div>
  );
}
