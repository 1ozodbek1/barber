"use client";

import { useTranslations } from "next-intl";
import { Scissors, Sparkles, Wind, Zap } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

const ICONS = [Scissors, Zap, Sparkles, Wind];

type ServiceItem = { name: string; price: string; desc: string };

export function ServicesSection() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];

  return (
    <section
      id="services"
      className="py-24 md:py-32 px-5 md:px-8 bg-background"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <ScrollReveal key={service.name} delay={i * 90}>
                <div className="group h-full rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <div className="flex items-center justify-center size-11 rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium">{service.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-border font-display text-xl text-primary">
                    {service.price}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
