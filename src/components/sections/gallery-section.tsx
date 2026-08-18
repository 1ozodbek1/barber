"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { GALLERY_IMAGES } from "@/lib/data";

export function GallerySection() {
  const t = useTranslations("gallery");

  return (
    <section id="gallery" className="py-24 md:py-32 px-5 md:px-8 bg-background">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <ScrollReveal
              key={img.src}
              delay={i * 70}
              className={img.tall ? "row-span-2" : ""}
            >
              <div className="group relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={img.src}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
