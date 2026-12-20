import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-navy-texture text-primary-foreground">
      <div className="container-site py-16 sm:py-24">
        <p className="eyebrow eyebrow-light animate-rise">{eyebrow}</p>
        <h1
          className="animate-rise mt-5 max-w-3xl text-4xl leading-[1.08] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        {children ? (
          <p
            className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {children}
          </p>
        ) : null}
      </div>
    </section>
  );
}
