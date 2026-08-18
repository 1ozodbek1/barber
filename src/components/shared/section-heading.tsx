import { cn } from "@/lib/utils";
import { ScrollReveal } from "./scroll-reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <ScrollReveal>
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-primary font-medium">
          <span className="h-px w-6 bg-primary" aria-hidden />
          {eyebrow}
        </span>
      </ScrollReveal>
      <ScrollReveal delay={80}>
        <h2 className="mt-4 text-3xl md:text-5xl font-medium text-balance leading-[1.15]">
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={150}>
          <p className="mt-4 text-muted-foreground text-base md:text-lg text-balance">
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
