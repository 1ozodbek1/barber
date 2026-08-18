"use client";

import { useTranslations } from "next-intl";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { StarRating } from "@/components/shared/star-rating";

type ReviewItem = { name: string; date: string; text: string };

export function ReviewsSection() {
  const t = useTranslations("reviews");
  const items = t.raw("items") as ReviewItem[];

  return (
    <section id="reviews" className="py-24 md:py-32 px-5 md:px-8 bg-card">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {items.map((review, i) => (
            <ScrollReveal key={review.name} delay={i * 100}>
              <div className="h-full rounded-lg border border-border bg-background p-6 flex flex-col">
                <Quote className="size-6 text-primary/50" />
                <StarRating count={5} />
                <p className="mt-4 text-sm text-foreground/85 leading-relaxed grow">
                  {review.text}
                </p>
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="text-sm font-medium">{review.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {review.date}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
