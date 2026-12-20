import { cn } from "@/lib/utils";
import { SITE } from "@/lib/site";

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative grid size-10 shrink-0 place-items-center rounded-xl font-display text-2xl leading-none",
          light ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground",
        )}
      >
        S
        <span className="absolute inset-x-2 bottom-1.5 h-px bg-gold" />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-display text-[1.15rem] tracking-tight",
            light ? "text-primary-foreground" : "text-primary",
          )}
        >
          {SITE.name}
        </span>
        <span
          className={cn(
            "text-[0.62rem] font-semibold uppercase tracking-[0.2em]",
            light ? "text-gold" : "text-gold-ink",
          )}
        >
          IELTS · PTE · Study Visa
        </span>
      </span>
    </span>
  );
}
