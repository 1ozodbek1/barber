"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  const t = useTranslations("hero");
  const titleLines = t("title").split("\n");

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1920&h=1080&fit=crop&auto=format&q=80"
          alt=""
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 md:px-8 text-center pt-24 pb-16">
        <span className="reveal in-view inline-flex items-center gap-2 text-xs md:text-sm tracking-[0.3em] uppercase text-primary font-medium">
          <span className="h-px w-8 bg-primary" aria-hidden />
          {t("eyebrow")}
          <span className="h-px w-8 bg-primary" aria-hidden />
        </span>

        <h1
          className="mt-6 text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.05] text-balance"
          style={{ animationDelay: "100ms" }}
        >
          {titleLines.map((line, i) => (
            <span key={i} className="block reveal in-view" style={{ animationDelay: `${100 + i * 120}ms` }}>
              {i === titleLines.length - 1 ? (
                <span className="text-primary">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </h1>

        <p className="reveal in-view mt-6 text-base md:text-lg text-foreground/80 max-w-xl mx-auto text-balance" style={{ animationDelay: "350ms" }}>
          {t("subtitle")}
        </p>

        <div className="reveal in-view mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animationDelay: "450ms" }}>
          <Button
            size="lg"
            onClick={() => scrollToSection("booking")}
            className="w-full sm:w-auto text-base px-8 h-12 group"
          >
            {t("cta_primary")}
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("services")}
            className="w-full sm:w-auto text-base px-8 h-12 border-white/15 bg-white/0 hover:bg-white/5"
          >
            {t("cta_secondary")}
          </Button>
        </div>

        <div
          className="reveal in-view mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto border-t border-white/10 pt-8"
          style={{ animationDelay: "550ms" }}
        >
          <Stat value="12+" label={t("stat_years")} />
          <Stat value="4,800+" label={t("stat_clients")} />
          <Stat value="4.9" label={t("stat_rating")} />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl md:text-3xl text-primary">{value}</div>
      <div className="mt-1 text-[11px] md:text-xs text-muted-foreground uppercase tracking-wide text-balance">
        {label}
      </div>
    </div>
  );
}
