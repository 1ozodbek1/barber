"use client";

import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { CONTACT_INFO } from "@/lib/data";

export function ContactSection() {
  const t = useTranslations("contact");

  const rows = [
    { icon: MapPin, label: t("address_label"), value: t("address") },
    { icon: Phone, label: t("phone_label"), value: CONTACT_INFO.phone },
    { icon: Mail, label: t("email_label"), value: CONTACT_INFO.email },
    { icon: Clock, label: t("hours_label"), value: t("hours") },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 px-5 md:px-8 bg-card">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} align="left" />

        <div className="mt-14 grid md:grid-cols-2 gap-8 items-stretch">
          <ScrollReveal delay={100} className="space-y-6">
            {rows.map((row) => (
              <div key={row.label} className="flex gap-4">
                <div className="flex items-center justify-center size-10 shrink-0 rounded-md bg-primary/10 text-primary">
                  <row.icon className="size-4.5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">
                    {row.label}
                  </div>
                  <div className="mt-1 whitespace-pre-line text-foreground/90">
                    {row.value}
                  </div>
                </div>
              </div>
            ))}
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative h-72 md:h-full min-h-72 rounded-lg overflow-hidden border border-border">
              <iframe
                src={CONTACT_INFO.mapEmbed}
                className="w-full h-full grayscale invert-[92%] contrast-[90%]"
                loading="lazy"
                title="map"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
