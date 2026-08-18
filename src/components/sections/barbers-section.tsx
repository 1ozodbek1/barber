"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { BARBER_IMAGES } from "@/lib/data";

type BarberItem = { name: string; title: string; exp: string };

export function BarbersSection() {
  const t = useTranslations("barbers");
  const items = t.raw("items") as BarberItem[];

  return (
    <section id="barbers" className="py-24 md:py-32 px-5 md:px-8 bg-card">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-16 grid sm:grid-cols-3 gap-6">
          {items.map((barber, i) => (
            <ScrollReveal key={barber.name} delay={i * 100}>
              <div className="group relative overflow-hidden rounded-lg">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={BARBER_IMAGES[i % BARBER_IMAGES.length]}
                    alt={barber.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <h3 className="text-xl font-medium text-white">
                    {barber.name}
                  </h3>
                  <p className="mt-1 text-sm text-primary">{barber.title}</p>
                  <p className="mt-1 text-xs text-white/60 uppercase tracking-wide">
                    {barber.exp} {t("years")}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
